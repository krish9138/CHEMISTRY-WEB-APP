window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q9',
  unit: 'QB-3',
  code: 'QB3-Q9',
  marks: 8,
  title: 'Disappearing-Filament Optical Pyrometer (Planck\'s Law)',
  keywords: 'Optical pyrometer disappearing filament Planck law 0.65 um red filter absorption filter eyepiece rheostat ammeter 700 3000 C emissivity distance black body',
  diagrams: [
    {
      title: 'Disappearing-Filament Optical Pyrometer Optics, Circuit & 3 Filament Views',
      caption: 'Fig. 3.9: Non-contact optical train (Target, Objective Lens, Absorption Filter, Lamp Filament, 0.65 μm Red Filter, Eyepiece & Eye) wired to Rheostat, Battery & Ammeter with 3 visual states',
      drawSteps: [
        'Draw the optical barrel left-to-right: glowing Hot Target -> Objective Lens -> optional Absorption Filter -> Reference Tungsten Lamp Filament -> 0.65 μm Red Monochromatic Filter -> Eyepiece -> Observer Eye.',
        'Wire the lamp filament below to the DC Battery, adjustable Rheostat slider, and Ammeter calibrated directly in °C.',
        'Draw the 3 ocular circular views on the top-right: (1) Dark filament (Too Cold), (2) Matched / Disappeared filament (Exact Temperature), (3) Bright filament (Too Hot).',
        'Include Planck\'s law, filter roles, emissivity & distance rules on bottom-right, plus 10+ crisp labels.',
        'Verify all labels are non-overlapping.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb309-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">DISAPPEARING-FILAMENT OPTICAL PYROMETER</text>

        <!-- Step 1: Optical Barrel & Ray Path (Upper Left x=175..590, y=68..265) -->
        <g data-step="1">
          <!-- Hot Target Glowing Surface -->
          <rect x="184" y="132" width="22" height="84" rx="4" fill="#dc2626" fill-opacity="0.85" stroke="#0f172a" stroke-width="2"/>
          <path d="M 190 124 Q 196 110 202 124" fill="none" stroke="#dc2626" stroke-width="2"/>
          <text x="195" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Target (&gt;700&deg;C)</text>

          <!-- Optical Housing Tube -->
          <rect x="242" y="114" width="330" height="120" fill="#f8fafc" fill-opacity="0.6" stroke="#0f172a" stroke-width="2.2"/>

          <!-- Objective Lens -->
          <ellipse cx="272" cy="174" rx="9" ry="44" fill="#dbeafe" fill-opacity="0.8" stroke="#0284C7" stroke-width="2"/>
          <!-- Rays converging onto Lamp Filament -->
          <line x1="206" y1="148" x2="272" y2="148" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2"/>
          <line x1="206" y1="200" x2="272" y2="200" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2"/>
          <line x1="272" y1="148" x2="394" y2="174" stroke="#dc2626" stroke-width="1.6"/>
          <line x1="272" y1="200" x2="394" y2="174" stroke="#dc2626" stroke-width="1.6"/>

          <!-- Absorption Filter (Smoked glass for >1400 deg C) -->
          <rect x="320" y="130" width="12" height="88" fill="#94a3b8" fill-opacity="0.7" stroke="#0f172a" stroke-width="1.6"/>

          <!-- Tungsten Lamp Bulb & Hairpin Filament -->
          <circle cx="394" cy="174" r="24" fill="#fef3c7" fill-opacity="0.7" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 388 194 L 388 172 Q 394 156 400 172 L 400 194" fill="none" stroke="#d97706" stroke-width="2.8"/>

          <!-- Monochromatic Red Filter (0.65 um) -->
          <rect x="458" y="130" width="12" height="88" fill="#dc2626" fill-opacity="0.6" stroke="#991b1b" stroke-width="1.8"/>

          <!-- Eyepiece Lens + Eye -->
          <line x1="394" y1="174" x2="526" y2="152" stroke="#dc2626" stroke-width="1.5"/>
          <line x1="394" y1="174" x2="526" y2="196" stroke="#dc2626" stroke-width="1.5"/>
          <ellipse cx="534" cy="174" rx="9" ry="42" fill="#dbeafe" fill-opacity="0.8" stroke="#0284C7" stroke-width="2"/>
          <!-- Eye -->
          <path d="M 594 174 Q 618 156 640 174 Q 618 192 594 174 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <circle cx="617" cy="174" r="6" fill="#0F766E"/>
        </g>

        <!-- Step 2: Lamp Excitation Circuit (Bottom Left) -->
        <g data-step="2">
          <rect x="242" y="266" width="330" height="148" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="407" y="288" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">Filament Current Control &amp; Calibrated Ammeter</text>

          <!-- Leads down from Lamp -->
          <polyline points="388,198 388,334 316,334" fill="none" stroke="#0f172a" stroke-width="2"/>
          <polyline points="400,198 400,334 468,334" fill="none" stroke="#0f172a" stroke-width="2"/>

          <!-- DC Battery (Bottom Center-Left) -->
          <line x1="296" y1="334" x2="296" y2="386" stroke="#0f172a" stroke-width="2"/>
          <line x1="340" y1="386" x2="360" y2="386" stroke="#0f172a" stroke-width="3.2"/>
          <line x1="344" y1="394" x2="356" y2="394" stroke="#0f172a" stroke-width="2"/>
          <polyline points="296,386 340,386" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <text x="322" y="405" text-anchor="middle" font-size="10.5" font-weight="700">Battery</text>

          <!-- Rheostat Variable Resistor -->
          <rect x="380" y="376" width="68" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="360" y1="386" x2="380" y2="386" stroke="#0f172a" stroke-width="2"/>
          <polyline points="414,358 414,376" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#qb309-arr)"/>
          <text x="414" y="406" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Rheostat</text>

          <!-- Calibrated Ammeter (in °C) -->
          <polyline points="448,386 502,386 502,334 468,334" fill="none" stroke="#0f172a" stroke-width="2"/>
          <circle cx="502" cy="360" r="20" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="502" y="365" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">A (&deg;C)</text>
        </g>

        <!-- Step 3: Three Filament Views Panel (Right Side) -->
        <g data-step="3">
          <rect x="656" y="54" width="222" height="360" rx="10" fill="#f8fafc" stroke="#dc2626" stroke-width="1.8"/>
          <text x="767" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">3 Eyepiece Visual States</text>

          <!-- View 1: Too Cold (Dark Filament) -->
          <circle cx="722" cy="134" r="36" fill="#f97316" fill-opacity="0.85" stroke="#0f172a" stroke-width="2"/>
          <path d="M 710 166 L 716 118 Q 722 104 728 118 L 734 166" fill="none" stroke="#1e293b" stroke-width="4.2"/>
          <text x="772" y="130" font-size="10.8" font-weight="700" fill="#0f172a">1. Darker:</text>
          <text x="772" y="146" font-size="10.2">Filament Cold</text>

          <!-- View 2: Matched / Disappears -->
          <circle cx="722" cy="234" r="36" fill="#f97316" fill-opacity="0.85" stroke="#0F766E" stroke-width="2.6"/>
          <path d="M 710 266 L 716 218 Q 722 204 728 218 L 734 266" fill="none" stroke="#fb923c" stroke-width="2" stroke-dasharray="3,2"/>
          <text x="772" y="230" font-size="10.8" font-weight="700" fill="#0F766E">2. Gone!</text>
          <text x="772" y="246" font-size="10.2" fill="#0F766E">Exact Match (&deg;C)</text>

          <!-- View 3: Too Hot (Bright Filament) -->
          <circle cx="722" cy="334" r="36" fill="#ea580c" fill-opacity="0.85" stroke="#0f172a" stroke-width="2"/>
          <path d="M 710 366 L 716 318 Q 722 304 728 318 L 734 366" fill="none" stroke="#fef08a" stroke-width="4.4"/>
          <text x="772" y="330" font-size="10.8" font-weight="700" fill="#b45309">3. Brighter:</text>
          <text x="772" y="346" font-size="10.2">Filament Too Hot</text>
        </g>

        <!-- Step 4: Bottom Engineering Rules Box -->
        <g data-step="4">
          <rect x="242" y="428" width="636" height="96" rx="10" fill="#fef3c7" fill-opacity="0.4" stroke="#d97706" stroke-width="1.8"/>
          <text x="560" y="452" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Key Physics, Filters &amp; Operating Limits (700 to 3000+ &deg;C)</text>
          <text x="560" y="474" text-anchor="middle" font-size="10.8">&bull; Red Filter (~0.65 &mu;m): Monochromatic comparison removes colour mismatch | Absorption Filter extends high range</text>
          <text x="560" y="494" text-anchor="middle" font-size="10.8">&bull; Non-Black Bodies: Apply emissivity (&epsilon;) correction | Independent of distance if target fills field behind filament</text>
          <text x="560" y="512" text-anchor="middle" font-size="10.5" fill="#475569">&bull; Calibrated against standard Black-Body furnace | Avoid dust/smoke &amp; transparent clean flames</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="158" y1="84" x2="272" y2="128" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="72" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="88" text-anchor="middle" fill="#0284C7">Objective Lens</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="136" x2="320" y2="136" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="124" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="140" text-anchor="middle">Absorption Filter</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="186" x2="184" y2="174" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="174" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="190" text-anchor="middle" fill="#dc2626">Glowing Hot Target</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="238" x2="394" y2="174" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="226" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="242" text-anchor="middle" fill="#b45309">Lamp Filament</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="292" x2="458" y2="174" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="280" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="296" text-anchor="middle" fill="#dc2626">Red Filter (0.65 &mu;m)</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="344" x2="534" y2="174" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="332" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="348" text-anchor="middle">Eyepiece &amp; Eye</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="396" x2="380" y2="386" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="384" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="400" text-anchor="middle" fill="#b45309">Battery &amp; Rheostat</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="450" x2="486" y2="372" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="438" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="454" text-anchor="middle" fill="#0F766E">Ammeter Calib. in &deg;C</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: DISAPPEARING-FILAMENT OPTICAL PYROMETER</text>
        <rect x="65" y="130" width="24" height="90" fill="#dc2626"/><text x="77" y="242" text-anchor="middle" font-weight="700">Target</text>
        <rect x="130" y="100" width="430" height="150" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <ellipse cx="170" cy="175" rx="8" ry="45" fill="#dbeafe" stroke="#0f172a"/><text x="170" y="90" text-anchor="middle" font-size="11">Objective</text>
        <line x1="230" y1="125" x2="230" y2="225" stroke="#475569" stroke-width="5"/><text x="230" y="90" text-anchor="middle" font-size="11">Absorp. Filter</text>
        <circle cx="315" cy="175" r="24" fill="#fef3c7" stroke="#0f172a"/><text x="315" y="142" text-anchor="middle" font-size="11" font-weight="700">Lamp</text>
        <line x1="400" y1="125" x2="400" y2="225" stroke="#dc2626" stroke-width="5"/><text x="400" y="90" text-anchor="middle" font-size="11">Red 0.65&mu;m</text>
        <ellipse cx="520" cy="175" rx="8" ry="45" fill="#dbeafe" stroke="#0f172a"/><text x="520" y="90" text-anchor="middle" font-size="11">Eyepiece</text>
        <text x="595" y="180" font-weight="700">Eye</text>
        <polyline points="308,199 308,330 390,330" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polyline points="322,199 322,330 220,330 220,380 420,380 420,330" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="320" y="405" text-anchor="middle" font-weight="700">Battery + Rheostat + Ammeter (&deg;C)</text>
        <circle cx="715" cy="130" r="32" fill="#f97316" stroke="#0f172a"/><text x="770" y="135" font-weight="700">Dark = Cold</text>
        <circle cx="715" cy="215" r="32" fill="#f97316" stroke="#0F766E" stroke-width="3"/><text x="770" y="220" font-weight="700" fill="#0F766E">Gone = Match</text>
        <circle cx="715" cy="300" r="32" fill="#f97316" stroke="#0f172a"/><text x="770" y="305" font-weight="700">Bright = Hot</text>
        <text x="450" y="485" text-anchor="middle" font-size="14" font-weight="700">Range: 700 to 3000+ &deg;C | Planck's Law | Apply Emissivity &epsilon; Correction</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Optical Construction & Role of Filters',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Planck's Radiation Law):</strong> The spectral brightness (radiance) emitted by an incandescent body at a specific wavelength rises sharply and uniquely with its absolute temperature; matching target brightness against a calibrated incandescent lamp filament determines temperature non-destructively.
        </div>
        <h4>Construction</h4>
        <ul>
          <li><strong>Optical Train:</strong> Front <strong>objective lens</strong> focuses hot target rays onto the plane of a reference tungsten <strong>lamp filament</strong>; viewer looks through an ocular <strong>eyepiece</strong>.</li>
          <li><strong>Role of Red Filter (~0.65 &mu;m):</strong> Narrows light to nearly a single monochromatic red wavelength so target vs. lamp colour differences never confuse the human eye.</li>
          <li><strong>Role of Absorption Filter:</strong> An optional smoked neutral-density filter swung in front of the filament attenuates dazzling extreme furnace radiance (&gt;1400 &deg;C) so the lamp filament is not overheated/burnt out, extending the measurable upper range.</li>
          <li><strong>Electrical Loop:</strong> DC battery, variable <strong>rheostat</strong>, and milliammeter calibrated directly in <strong>&deg;C</strong> (calibrated originally against a standard black-body furnace).</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Emissivity Correction & Distance Independence',
      icon: '&#129518;',
      html: `
        <ol>
          <li>Aim the pyrometer telescope at the furnace opening/molten body (~<strong>700 to 3000+ &deg;C</strong>) and focus the target image cleanly in the filament plane.</li>
          <li>Adjust the rheostat current while watching the filament against the glowing background:
            <ul>
              <li><strong>Filament appears Darker than background:</strong> filament is <em>too cold</em>—increase current.</li>
              <li><strong>Filament appears Brighter than background:</strong> filament is <em>too hot</em>—reduce current.</li>
              <li><strong>Filament Disappears cleanly into background:</strong> spectral brightness matches—read temperature directly from the &deg;C ammeter scale.</li>
            </ul>
          </li>
        </ol>
        <ul>
          <li><strong>Emissivity Correction:</strong> Because real furnace objects are non-black bodies (&epsilon; &lt; 1), raw optical brightness reads slightly below true temperature; apply an <strong>emissivity correction</strong>.</li>
          <li><strong>Independence of Distance:</strong> Reading is practically independent of distance as long as the hot target fully fills the field of view behind the filament (target solid angle covers aperture).</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Strictly non-contact measurement, tracks moving, distant, or molten targets easily, good accuracy (&plusmn;5–10 &deg;C at 1500 &deg;C), and handles extreme heat where thermocouples melt.</div>
        <div class="block-lim"><strong>Limitations:</strong> Requires manual human visual matching (subjective fatigue), unusable below ~700 &deg;C (target must glow visibly) or on transparent non-luminous clean flames, and reads low when furnace smoke, fumes, or dust absorb radiation.</div>
        <p><strong>Applications:</strong> Steelmaking &amp; blast furnaces, molten metal baths, rotary cement kilns, and heavy forging operations.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Principle:</strong> Planck\'s law brightness matching at 0.65 μm red filter; filament disappears at equal T.',
      '<strong>Filters:</strong> Red (0.65 μm) gives monochromatic match; Absorption filter cuts dazzling glare to protect filament >1400 °C.',
      '<strong>Rules:</strong> Non-black body needs emissivity (ε) correction; distance-independent if target fills FOV.'
    ],
    equations: 'Range: ~700 to 3000+ °C | Black-body calibration | Emissivity ε < 1 reads low unless corrected',
    bullets: [
      '3 views: Darker (too cold), Brighter (too hot), Disappears (exact match -> read °C ammeter).',
      'Non-contact for moving/molten targets; fails on clean flames or heavy smoke/dust.'
    ]
  },
  memory: {
    mnemonic: 'Dark cold, Bright hot, Gone right.',
    expansion: [
      'Dark filament silhouette against furnace = too cold -> raise rheostat current',
      'Bright glowing filament = too hot -> lower rheostat current',
      'Gone (disappears into 0.65 μm red background) = exact brightness match -> read °C ammeter'
    ],
    story: 'Try hiding a black wire vs a neon wire in front of an orange campfire: only when your wire heats to the exact campfire orange does it vanish right before your eyes!',
    flow: 'Target -> Objective -> [Absorption] -> Lamp + Rheostat -> 0.65 μm Red Filter -> Eye -> Match',
    revise30s: [
      'Red filter = 0.65 μm monochromatic match; Absorption filter extends >1400 °C.',
      'Independent of distance provided target fills field behind filament.',
      'Applications: furnaces, molten metals, kilns, forging (700–3000+ °C).'
    ]
  },
  flashcards: [
    { front: 'Explain the roles of both the Red Filter and the Absorption Filter in an optical pyrometer.', back: 'The ~0.65 μm red filter isolates one monochromatic wavelength so colour shifts do not fool the eye. The absorption filter reduces intense brightness so the lamp filament never overheats, extending range.' },
    { front: 'What are the three visual filament states and how does distance affect the reading?', back: 'Darker = filament too cold; Brighter = filament too hot; Disappeared = match. Reading is independent of distance provided the hot target fills the field behind the filament.' },
    { front: 'Why do non-black bodies and smoky atmospheres cause errors in optical pyrometers?', back: 'Non-black bodies (ε < 1) and intervening dust/smoke radiate/transmit less energy, making the pyrometer read lower than true temperature unless emissivity correction is applied.' }
  ],
  quiz: [
    {
      q: 'While sighting a molten steel bath through an optical pyrometer, the lamp filament stands out BRIGHTER than the bath. What does this indicate?',
      options: ['Lamp is too cold — increase current', 'Lamp is too hot — reduce rheostat current', 'Temperature is exact — read scale', 'Target emissivity equals 1.0'],
      answer: 1,
      explain: 'A bright glowing filament is hotter than the target background; reduce rheostat current until it disappears.'
    },
    {
      q: 'Why does an optical pyrometer include an ~0.65 μm monochromatic red filter?',
      options: ['To convert temperature into pressure', 'To compare brightness at nearly a single wavelength without colour bias', 'To measure temperatures below 0 °C', 'To heat the reference battery'],
      answer: 1,
      explain: 'A narrow red passband makes brightness matching purely intensity-based regardless of colour shifts.'
    }
  ],
  selfTest: [
    { q: 'Explain optical pyrometer principle, construction, filters (0.65 μm red & absorption), and 3 visual states.', a: 'Uses Planck\'s law brightness match. Parts: objective lens, absorption filter (extends range), lamp, 0.65 μm red filter, eyepiece, battery, rheostat, °C ammeter. Darker=cold, Brighter=hot, Disappears=exact match.' },
    { q: 'Explain calibration, emissivity correction, and why readings are independent of distance.', a: 'Calibrated vs black-body furnace; non-black bodies need emissivity correction (read low otherwise). Distance-independent whenever target fills field behind filament.' },
    { q: 'State range, advantages, limitations, and 4 industrial applications of optical pyrometers.', a: 'Range: 700–3000+ °C. Merits: non-contact, moving/molten targets, good accuracy. Limits: manual eye matching, >700 °C only, clean flame/smoke error. Uses: furnaces, molten metal, kilns, forging.' }
  ],
  commonMistakes: [
    'Reversing dark/bright filament diagnosis (brighter means hotter than target, not colder).',
    'Leaving out the 0.65 μm red filter or absorption filter role in the explanation.',
    'Writing that optical pyrometer reading drops with distance when target fills FOV.'
  ]
});
