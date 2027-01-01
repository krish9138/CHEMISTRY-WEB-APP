window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q2',
  unit: 'QB-3',
  code: 'QB3-Q2',
  marks: 7,
  title: 'Calibration of a Liquid-in-Glass Thermometer',
  keywords: 'Calibration liquid in glass mercury nitrogen N2 expansion bulb ice point steam point stem correction 0.00016 n t1-t2 parallax immersion mercury vs alcohol',
  diagrams: [
    {
      title: 'Liquid-in-Glass Thermometer Anatomy & Ice/Steam Point Calibration Setup',
      caption: 'Fig. 3.2: Thermometer details (sensing bulb, Hg column, N2 gas fill, expansion bulb, stem, immersion mark) alongside Ice-Point & Steam-Point calibration baths and error table',
      drawSteps: [
        'Draw the vertical Mercury-in-Glass Thermometer on the left with sensing bulb, capillary bore, graduated stem scale, immersion mark, upper N2 gas space, and safety expansion bulb.',
        'Draw the Ice-Point bath in the center (crushed melting pure ice + water beaker) checking 0 °C.',
        'Draw the Steam-Point hypsometer setup on the top-right (boiling water flask, jacketed steam chamber, barometer note) checking 100 °C.',
        'Draw the Stirred Comparison Bath + Error Correction graph/formula panel on the bottom-right.',
        'Label all 10+ specified elements clearly with leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb302-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb302-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">LIQUID-IN-GLASS THERMOMETER &amp; CALIBRATION PROCEDURE</text>

        <!-- Step 1: Thermometer Construction (Center-Left x=260..325) -->
        <g data-step="1">
          <!-- Outer Glass Stem -->
          <rect x="272" y="88" width="40" height="346" rx="14" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Upper Expansion (Safety) Bulb + Nitrogen Gas -->
          <circle cx="292" cy="108" r="11" fill="#dbeafe" stroke="#0284C7" stroke-width="1.6"/>
          <!-- Fine Capillary Bore -->
          <rect x="288" y="118" width="8" height="316" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
          <!-- Bottom Sensing Bulb filled with Mercury -->
          <ellipse cx="292" cy="466" rx="22" ry="34" fill="#64748b" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Mercury Column rising in capillary to y=220 -->
          <rect x="289" y="220" width="6" height="222" fill="#475569"/>
          <!-- Immersion Mark ring -->
          <line x1="270" y1="382" x2="314" y2="382" stroke="#dc2626" stroke-width="2.4"/>
          <!-- Scale Graduations -->
          <line x1="300" y1="180" x2="312" y2="180" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="300" y1="220" x2="312" y2="220" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="300" y1="260" x2="312" y2="260" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="300" y1="300" x2="312" y2="300" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="300" y1="340" x2="312" y2="340" stroke="#0f172a" stroke-width="1.4"/>
          <text x="315" y="184" font-size="9.5" font-weight="700">100</text>
          <text x="315" y="224" font-size="9.5" font-weight="700" fill="#dc2626">t1</text>
          <text x="315" y="344" font-size="9.5" font-weight="700">0&deg;C</text>
        </g>

        <!-- Step 2: Ice-Point Calibration Setup (Middle Panel) -->
        <g data-step="2">
          <rect x="372" y="64" width="228" height="218" rx="10" fill="#f0fdfa" stroke="#0284C7" stroke-width="1.8"/>
          <text x="486" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Ice Point Setup (0 &deg;C)</text>
          <!-- Beaker with melting pure ice cubes + water -->
          <rect x="434" y="138" width="104" height="122" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
          <polygon points="444,154 462,150 464,170 446,172" fill="#ffffff" stroke="#0284C7"/>
          <polygon points="496,158 518,154 522,174 498,176" fill="#ffffff" stroke="#0284C7"/>
          <polygon points="452,190 472,188 470,208 450,206" fill="#ffffff" stroke="#0284C7"/>
          <polygon points="500,196 520,192 522,212 502,214" fill="#ffffff" stroke="#0284C7"/>
          <!-- Thermometer immersed -->
          <rect x="481" y="98" width="10" height="134" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="486" cy="236" r="8" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <text x="486" y="274" text-anchor="middle" font-size="10.5" font-weight="600">Melting pure ice + distilled H2O</text>
        </g>

        <!-- Step 3: Steam-Point Hypsometer Setup (Top Right) -->
        <g data-step="3">
          <rect x="618" y="64" width="260" height="218" rx="10" fill="#fef3c7" fill-opacity="0.4" stroke="#d97706" stroke-width="1.8"/>
          <text x="748" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Steam Point Setup (100 &deg;C)</text>
          <!-- Boiling flask + steam jacket -->
          <rect x="698" y="114" width="76" height="122" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <rect x="702" y="196" width="68" height="36" fill="#bae6fd"/>
          <!-- Burner waves -->
          <path d="M 718 248 Q 726 238 734 248 Q 742 238 750 248" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <!-- Steam rising arrows -->
          <path d="M 718 188 L 718 156" stroke="#b45309" stroke-width="1.6" marker-end="url(#qb302-arr)"/>
          <path d="M 754 188 L 754 156" stroke="#b45309" stroke-width="1.6" marker-end="url(#qb302-arr)"/>
          <!-- Thermometer inside steam -->
          <rect x="731" y="96" width="10" height="86" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="736" cy="184" r="7" fill="#475569"/>
          <!-- Side steam vent -->
          <polyline points="774,132 798,132 798,148" fill="none" stroke="#0f172a" stroke-width="2"/>
          <text x="804" y="142" font-size="10" font-weight="700">Steam</text>
          <text x="748" y="272" text-anchor="middle" font-size="10.5" font-weight="600">Correct 100 &deg;C for barometric P</text>
        </g>

        <!-- Step 4: Comparison Bath, Equations & Record Table (Bottom Right) -->
        <g data-step="4">
          <rect x="372" y="298" width="506" height="226" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="625" y="322" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Stem Correction, Log Table &amp; Bath Comparison</text>
          <text x="625" y="348" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">&Delta;T = 0.00016 &middot; n &middot; (t1 &minus; t2)</text>
          <text x="625" y="368" text-anchor="middle" font-size="10.8" fill="#475569">n = emergent deg | t1 = indicated | t2 = mean stem temp</text>

          <line x1="392" y1="382" x2="858" y2="382" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="625" y="404" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0F766E">Log Columns: True Temp | Indicated | Error | Correction (True &minus; Indicated)</text>
          <text x="625" y="428" text-anchor="middle" font-size="10.8">&bull; Stirred liquid bath + standard Pt RTD/calibrated reference</text>
          <text x="625" y="448" text-anchor="middle" font-size="10.8">&bull; Tap lightly &amp; read at eye level (avoid parallax)</text>
          <text x="625" y="468" text-anchor="middle" font-size="10.8">&bull; Recheck 0 &deg;C ice point after cooling (check glass shift)</text>
          <text x="625" y="492" text-anchor="middle" font-size="10.8" fill="#b45309">Hg: uniform exp., non-wetting | Alcohol: ultra-low temp</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="74" x2="292" y2="98" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="62" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="78" text-anchor="middle" fill="#0284C7">Safety Expansion Bulb</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="122" x2="286" y2="124" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="110" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="126" text-anchor="middle" fill="#0284C7">N2 Gas (Raises BP)</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="174" x2="288" y2="174" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="162" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="178" text-anchor="middle">Fine Capillary Bore</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="226" x2="272" y2="226" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="214" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="230" text-anchor="middle">Graduated Stem Scale</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="280" x2="289" y2="280" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="268" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="284" text-anchor="middle">Mercury (Hg) Column</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="334" x2="272" y2="334" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="322" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="338" text-anchor="middle">Glass Stem Wall</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="382" x2="270" y2="382" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="370" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="386" text-anchor="middle" fill="#dc2626">Immersion Line Mark</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="466" x2="270" y2="466" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="454" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="470" text-anchor="middle" fill="#0F766E">Sensing Bulb (Hg)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: LIQUID-IN-GLASS THERMOMETER &amp; CALIBRATION</text>
        <rect x="140" y="80" width="38" height="330" rx="12" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="159" cy="100" r="10" fill="#dbeafe" stroke="#0f172a"/>
        <ellipse cx="159" cy="442" rx="22" ry="32" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
        <line x1="159" y1="220" x2="159" y2="412" stroke="#0f172a" stroke-width="5"/>
        <line x1="138" y1="360" x2="180" y2="360" stroke="#dc2626" stroke-width="2"/>
        <text x="192" y="104" font-size="12" font-weight="600">Expansion Bulb + N2</text>
        <text x="192" y="220" font-size="12" font-weight="600">Capillary + Scale</text>
        <text x="192" y="364" font-size="12" font-weight="600" fill="#dc2626">Immersion Mark</text>
        <text x="192" y="446" font-size="12" font-weight="600">Sensing Bulb</text>
        <rect x="400" y="100" width="180" height="160" fill="none" stroke="#0f172a" stroke-width="2"/><text x="490" y="185" text-anchor="middle" font-weight="700">Ice Bath (0 &deg;C)</text>
        <rect x="620" y="100" width="210" height="160" fill="none" stroke="#0f172a" stroke-width="2"/><text x="725" y="185" text-anchor="middle" font-weight="700">Steam Bath (100 &deg;C)</text>
        <text x="615" y="350" text-anchor="middle" font-size="14" font-weight="700">Stem Correction: &Delta;T = 0.00016 &middot; n &middot; (t1 &minus; t2)</text>
        <text x="615" y="385" text-anchor="middle" font-size="13">1. Inspect &rarr; 2. Ice Point &rarr; 3. Steam Point &rarr; 4. Stirred Bath &rarr; 5. Error Curve &rarr; 6. Recheck Ice</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Construction, Principle & Mercury vs. Alcohol',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Relies on differential volumetric thermal expansion between the enclosed thermometric liquid and the surrounding glass bulb/stem.
        </div>
        <ul>
          <li><strong>Construction:</strong> Thin-walled glass sensing bulb connected to a fine uniform capillary bore in a graduated glass stem, capped by a safety <strong>expansion bulb</strong>. High-range mercury thermometers contain pressurized <strong>nitrogen (N<sub>2</sub>)</strong> above the mercury to raise its boiling point and extend operating range.</li>
          <li><strong>Mercury vs. Alcohol:</strong> <strong>Mercury</strong> expands uniformly, conducts heat quickly, and does not wet glass walls (sharp meniscus); <strong>alcohol</strong> wets glass slightly and has a lower boiling point, making it ideal for cryogenic/low temperatures (&minus;80 &deg;C).</li>
        </ul>
      `
    },
    {
      heading: '2. 7-Step Calibration Procedure & Standards',
      icon: '&#129518;',
      html: `
        <p>Calibration checks against <strong>fixed points</strong> of the temperature scale and a <strong>calibrated standard thermometer</strong> (such as a standard Platinum Resistance Thermometer) inside a well-stirred uniform bath:</p>
        <ol>
          <li><strong>Inspect &amp; Clean:</strong> Wash bulb/stem and verify the liquid thread is continuous with no trapped gas bubbles.</li>
          <li><strong>Ice Point (0 &deg;C):</strong> Immerse upright into melting pure crushed ice moistened with distilled water, allow equilibration, tap gently, and read 0 &deg;C.</li>
          <li><strong>Steam Point (100 &deg;C):</strong> Expose inside a hypsometer to steam rising from boiling distilled water, apply barometric pressure correction, and record 100 &deg;C.</li>
          <li><strong>Intermediate Points:</strong> Place in a stirred liquid bath beside a calibrated Pt-RTD reference; approach test temperatures with <em>slowly rising</em> temperature.</li>
          <li><strong>Read Properly:</strong> Lightly tap the stem to stop meniscus sticking and read strictly at eye level to eliminate <strong>parallax error</strong>.</li>
          <li><strong>Record &amp; Plot:</strong> Tabulate <em>True Temp | Indicated Reading | Error | Correction (= True &minus; Indicated)</em> and plot the calibration curve.</li>
          <li><strong>Recheck Ice Point:</strong> After cooling, re-verify the 0 &deg;C reading to detect permanent bulb glass creep/ageing.</li>
        </ol>
        <div class="me-eq">
          Emergent Stem Correction (Mercury): &nbsp; <strong>&Delta;T = 0.00016 &middot; n &middot; (t<sub>1</sub> &minus; t<sub>2</sub>)</strong><br>
          (where <em>n</em> = emergent degrees above bath, <em>t<sub>1</sub></em> = indicated temp, <em>t<sub>2</sub></em> = mean ambient stem temp)
        </div>
      `
    },
    {
      heading: '3. Immersion Types, Errors, Merits & Limitations',
      icon: '&#128295;',
      html: `
        <ul>
          <li><strong>Immersion Types:</strong> Use strictly as etched on the stem—<em>partial immersion</em> (to etched ring mark), <em>total immersion</em> (to top of liquid thread), or <em>complete immersion</em> (entire stem submerged).</li>
          <li><strong>Common Errors:</strong> Parallax viewing error, wrong immersion depth, thermal <strong>glass ageing</strong> (ice-point shift), and non-uniform capillary bore.</li>
        </ul>
        <div class="block-adv"><strong>Advantages:</strong> Very cheap, simple, requires no electrical power, and serves as a direct local reference check.</div>
        <div class="block-lim"><strong>Limitations:</strong> Fragile glass construction, sluggish thermal response, local reading only (no remote signal), and toxic mercury contamination hazard if broken.</div>
        <p><strong>Applications:</strong> Chemistry/physics laboratories, calibration check standards, and ambient process checks.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Nitrogen Fill:</strong> Pressurised N2 above Hg stops boiling and extends upper temperature range.',
      '<strong>7-Step Flow:</strong> Clean -> Ice 0 °C -> Steam 100 °C -> Stirred bath vs RTD -> Tap/eye-level -> Error table -> Recheck Ice.',
      '<strong>Log Columns:</strong> True temp, Indicated reading, Error, Correction (True − Indicated).'
    ],
    equations: 'Correction = True − Indicated | Emergent Stem: ΔT = 0.00016·n·(t1 − t2)',
    bullets: [
      'Immersion types: partial (at mark), total (to thread tip), complete (entire unit).',
      'Hg expands uniformly & non-wetting; alcohol used at low temperatures; avoid parallax/ageing.'
    ]
  },
  memory: {
    mnemonic: 'Ice, Steam, Compare, Correct.',
    expansion: [
      'Ice: verify 0 °C in melting pure crushed ice + distilled water',
      'Steam: verify 100 °C in hypsometer with barometric correction',
      'Compare: stirred uniform bath beside standard Pt RTD; Correct: ΔT = 0.00016·n·(t1 − t2) & recheck ice'
    ],
    story: 'Treat the thermometer like a runner: check starting line (0 °C ice), check finish line (100 °C steam), pace against a pro coach (standard RTD in stirred bath), then check cooldown (recheck ice)!',
    flow: 'Inspect -> Ice (0 °C) -> Steam (100 °C) -> Stirred Bath vs Pt RTD -> Plot Curve -> Recheck Ice',
    revise30s: [
      'N2 gas + expansion bulb prevent rupture and extend Hg boiling range.',
      'Errors: parallax, wrong immersion, glass ageing, non-uniform bore.',
      'Hg vs alcohol: Hg uniform/non-wetting; alcohol for cryogenic cold.'
    ]
  },
  flashcards: [
    { front: 'Why is nitrogen (N2) filled above mercury and an expansion bulb added at the top?', back: 'Pressurized N2 elevates mercury\'s boiling point to extend high-temperature range, while the expansion bulb protects against rupture on slight accidental overheating.' },
    { front: 'State the emergent stem correction formula for a mercury-in-glass thermometer.', back: 'ΔT = 0.00016 · n · (t1 − t2), where n is emergent degrees, t1 is indicated temperature, and t2 is mean emergent stem temperature.' },
    { front: 'Why do you recheck the ice point at the end of thermometer calibration?', back: 'To confirm that glass bulb strain or permanent thermal ageing did not shift the zero point during heating.' }
  ],
  quiz: [
    {
      q: 'If a mercury thermometer indicates t1 = 150 °C with n = 80° of stem emerging at ambient t2 = 30 °C, what is the stem correction ΔT?',
      options: ['0.16 °C', '1.536 °C', '0.016 °C', '4.80 °C'],
      answer: 1,
      explain: 'ΔT = 0.00016 × 80 × (150 − 30) = 0.00016 × 9600 = 1.536 °C.'
    },
    {
      q: 'Which column definition correctly gives thermometer calibration Correction?',
      options: ['Indicated − True', 'True − Indicated', '(True + Indicated)/2', 'Steam − Ice'],
      answer: 1,
      explain: 'Correction added to the indicated reading equals True − Indicated.'
    }
  ],
  selfTest: [
    { q: 'List all 7 steps of liquid-in-glass thermometer calibration and the 4 columns recorded.', a: '(1) Clean/inspect unbroken thread; (2) Ice point 0 °C; (3) Steam point 100 °C with barometer correction; (4) Stirred bath vs standard RTD (rising T); (5) Tap & eye-level read; (6) Tabulate True, Indicated, Error, Correction = True − Indicated; (7) Recheck ice point.' },
    { q: 'Explain partial/total/complete immersion and write the emergent stem correction equation.', a: 'Partial dips to etched mark; total to liquid column top; complete submerges whole stem. Stem correction ΔT = 0.00016·n·(t1 − t2).' },
    { q: 'Compare mercury vs alcohol and list 4 errors plus advantages/limitations.', a: 'Hg is uniform/non-wetting; alcohol suits low temps. Errors: parallax, immersion, glass ageing, uneven bore. Merits: cheap, simple. Limits: fragile, slow, local, Hg hazard.' }
  ],
  commonMistakes: [
    'Writing Correction = Indicated − True instead of True − Indicated.',
    'Forgetting barometric correction at steam point or rechecking ice point after heating.',
    'Omitting nitrogen fill and expansion safety bulb in construction.'
  ]
});
