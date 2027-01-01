window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q13',
  unit: 'QB-3',
  code: 'QB3-Q13',
  marks: 8,
  title: 'Hydrostatic Liquid Level Measurement (Open & Closed Tanks)',
  keywords: 'Hydrostatic level pressure P = rho g h open tank closed pressurised DP cell diaphragm HP LP wet leg dry leg zero suppression zero elevation 24.5 kPa 2.5 m density',
  diagrams: [
    {
      title: 'Hydrostatic Level in Open Tank & Closed Pressurised Tank with DP Cell',
      caption: 'Fig. 3.13: (a) Open vented tank bottom gauge; (b) Closed pressurised vessel with DP cell diaphragm, HP/LP impulse lines, valves, datum reference, wet/dry leg notes & 2.5 m worked example',
      drawSteps: [
        'Draw Open Tank (a) on center-left: atmospheric vented tank with bottom shutoff valve and pressure gauge/transmitter reading P = ρgh.',
        'Draw Closed Pressurised Tank (b) in center-right with vapour gas pressure PL above liquid height h, HP bottom tap valve, LP top gas tap valve, and datum line.',
        'Draw the Differential Pressure (DP) cell below datum showing internal flexible diaphragm, HP/LP chambers, and transmitter output.',
        'Include worked numerical (24.5 kPa -> 2.5 m), zero suppression/elevation, and 2-DP-cell density compensation inset.',
        'Place all 10+ specified labels cleanly with zero overlaps.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb313-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">HYDROSTATIC LIQUID LEVEL MEASUREMENT (OPEN &amp; CLOSED TANKS)</text>

        <!-- Step 1: Open Vented Tank (Center-Left x=180..410) -->
        <g data-step="1">
          <rect x="176" y="54" width="218" height="316" rx="10" fill="#f8fafc" stroke="#0284C7" stroke-width="1.8"/>
          <text x="285" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">(a) Open Atmospheric Tank</text>

          <!-- Open top vessel -->
          <polyline points="212,110 212,286 350,286 350,110" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="214" y="168" width="134" height="116" fill="#ccfbf1" fill-opacity="0.75"/>
          <line x1="214" y1="168" x2="348" y2="168" stroke="#0F766E" stroke-width="2"/>
          <text x="281" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Patm (Open)</text>

          <!-- Height arrow h -->
          <line x1="232" y1="168" x2="232" y2="284" stroke="#0F766E" stroke-width="2" marker-start="url(#qb313-arr)" marker-end="url(#qb313-arr)"/>
          <text x="242" y="232" font-size="12" font-weight="700" fill="#0F766E">h</text>

          <!-- Bottom Valve + Pressure Gauge -->
          <line x1="281" y1="286" x2="281" y2="322" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="271,296 291,310 271,310 291,296" fill="#d97706" stroke="#0f172a" stroke-width="1.2"/>
          <circle cx="281" cy="340" r="20" fill="#ffffff" stroke="#0284C7" stroke-width="2.2"/>
          <text x="281" y="344" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284C7">PG</text>
        </g>

        <!-- Step 2: Closed Pressurised Tank & DP Cell (Right Panel x=410..880) -->
        <g data-step="2">
          <rect x="410" y="54" width="470" height="316" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="645" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) Closed Pressurised Vessel with DP Cell</text>

          <!-- Closed Pressure Vessel -->
          <rect x="454" y="102" width="160" height="176" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="456" y="168" width="156" height="106" fill="#ccfbf1" fill-opacity="0.78"/>
          <line x1="456" y1="168" x2="612" y2="168" stroke="#0F766E" stroke-width="2"/>
          <text x="534" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Gas Space Pgas</text>

          <!-- Liquid Head h -->
          <line x1="478" y1="168" x2="478" y2="274" stroke="#0F766E" stroke-width="2" marker-start="url(#qb313-arr)" marker-end="url(#qb313-arr)"/>
          <text x="488" y="226" font-size="12" font-weight="700" fill="#0F766E">h</text>

          <!-- Datum Line across Tank Bottom -->
          <line x1="428" y1="278" x2="774" y2="278" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,3"/>
          <text x="820" y="282" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">Datum</text>

          <!-- LP Top Gas Tap + Isolation Valve + Impulse Line -->
          <polyline points="614,124 794,124 794,256" fill="none" stroke="#0284C7" stroke-width="2.4"/>
          <polygon points="650,116 670,132 650,132 670,116" fill="#d97706" stroke="#0f172a"/>

          <!-- HP Bottom Liquid Tap + Isolation Valve + Impulse Line -->
          <polyline points="614,256 710,256 710,322 726,322" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <polygon points="650,248 670,264 650,264 670,248" fill="#d97706" stroke="#0f172a"/>

          <!-- DP Cell Body with Flexible Diaphragm below Datum -->
          <rect x="726" y="294" width="110" height="58" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M 781 296 Q 767 323 781 350" fill="none" stroke="#dc2626" stroke-width="3.2"/>
          <polyline points="794,256 794,322 836,322" fill="none" stroke="#0284C7" stroke-width="2"/>
          <text x="752" y="328" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">HP</text>
          <text x="812" y="314" text-anchor="middle" font-size="11" font-weight="700" fill="#0284C7">LP</text>
          <text x="781" y="366" text-anchor="middle" font-size="10.2" font-weight="700" fill="#115E59">DP Transmitter</text>
        </g>

        <!-- Step 3: Equations, Worked Example & Suppression/Elevation Panel (Bottom) -->
        <g data-step="3">
          <rect x="176" y="384" width="704" height="142" rx="10" fill="#fef3c7" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>
          <text x="528" y="408" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">Equations, Suppression/Elevation &amp; Density Compensation</text>
          <text x="528" y="432" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Open Tank: P = &rho;gh &rArr; h = P / (&rho;g) &nbsp;|&nbsp; Closed Tank: h = (PH &minus; PL) / (&rho;g)</text>
          <text x="196" y="458" font-size="11" font-weight="700" fill="#0F766E">&bull; Worked Example: P = 24.5 kPa in water (&rho;=1000): h = 24500 / (1000 &times; 9.81) = 2.5 m</text>
          <text x="196" y="480" font-size="10.8">&bull; Zero Suppression: DP below tank bottom (subtract static leg head) | Zero Elevation: wet filled reference leg</text>
          <text x="196" y="502" font-size="10.8" fill="#475569">&bull; Density Compensation: Mount a second DP cell across fixed submerged height to measure &rho; continuously</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="158" y1="84" x2="212" y2="118" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="72" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="88" text-anchor="middle" fill="#0284C7">Open Atmospheric Tank</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="138" x2="281" y2="338" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="126" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="142" text-anchor="middle">Bottom Pressure Gauge</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="194" x2="454" y2="138" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="182" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="198" text-anchor="middle" fill="#dc2626">Closed Gas Space (PL)</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="248" x2="478" y2="218" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="236" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="252" text-anchor="middle" fill="#0F766E">Liquid Height h</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="304" x2="660" y2="128" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="292" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="308" text-anchor="middle" fill="#0284C7">LP Line &amp; Valve</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="358" x2="660" y2="256" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="346" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="362" text-anchor="middle" fill="#dc2626">HP Line &amp; Valve</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="414" x2="726" y2="322" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="402" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="418" text-anchor="middle" fill="#0F766E">DP Cell &amp; Diaphragm</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="474" x2="432" y2="278" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="462" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="478" text-anchor="middle">Datum &amp; Wet/Dry Leg</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: HYDROSTATIC LEVEL (OPEN &amp; CLOSED TANKS)</text>
        <polyline points="90,110 90,290 250,290 250,110" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="92" y="170" width="156" height="118" fill="#ccfbf1"/>
        <line x1="170" y1="290" x2="170" y2="330" stroke="#0f172a" stroke-width="2"/>
        <circle cx="170" cy="350" r="20" fill="none" stroke="#0f172a" stroke-width="2"/><text x="170" y="355" text-anchor="middle" font-weight="700">PG</text>
        <text x="170" y="395" text-anchor="middle" font-weight="700">Open: h = P/(&rho;g)</text>
        <rect x="420" y="100" width="190" height="190" rx="12" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="422" y="170" width="186" height="118" fill="#ccfbf1"/>
        <text x="515" y="135" text-anchor="middle" font-weight="700">Gas Space PL</text>
        <polyline points="610,125 750,125 750,285" fill="none" stroke="#0284C7" stroke-width="2"/>
        <polyline points="610,270 675,270 675,310" fill="none" stroke="#dc2626" stroke-width="2"/>
        <rect x="675" y="285" width="90" height="50" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="720" y1="285" x2="720" y2="335" stroke="#dc2626" stroke-width="3"/>
        <text x="720" y="355" text-anchor="middle" font-weight="700">DP Cell (HP/LP + Diaphragm)</text>
        <text x="640" y="395" text-anchor="middle" font-weight="700">Closed: h = (PH &minus; PL)/(&rho;g)</text>
        <text x="450" y="468" text-anchor="middle" font-size="14" font-weight="700">Example: 24.5 kPa water &rArr; 24500/(1000&times;9.81) = 2.5 m | Zero Suppression/Elevation | 2nd DP for &rho;</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Hydrostatic Principle, Open Tank & Closed Pressurised Tank',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Hydrostatic pressure at a depth <em>h</em> beneath a liquid free surface varies directly with fluid height and density: <strong>P = &rho; &middot; g &middot; h</strong>.
        </div>
        <ul>
          <li><strong>Open Tank:</strong> Connect a pressure gauge or single-port transmitter at the tank bottom (datum) with its reference port vented directly to atmospheric air.</li>
          <li><strong>Closed Pressurised Tank:</strong> Static vapour pressure <em>P<sub>gas</sub></em> acts on top of the liquid. A <strong>Differential Pressure (DP) cell</strong> connects its High-Pressure (<strong>HP</strong>) side to the tank bottom and its Low-Pressure (<strong>LP</strong>) side to the top gas space, cancelling gas pressure automatically.</li>
          <li><strong>Working:</strong> Net differential pressure <em>(P<sub>H</sub> &minus; P<sub>L</sub>)</em> deflects the DP diaphragm, producing a linear pneumatic or 4–20 mA output.</li>
        </ul>
        <div class="me-eq">
          Open Tank: &nbsp; <strong>h = <span class="me-frac"><span class="me-num">P</span><span class="me-den">&rho; g</span></span></strong> &nbsp;&nbsp;|&nbsp;&nbsp;
          Closed Pressurised Tank: &nbsp; <strong>h = <span class="me-frac"><span class="me-num">P<sub>H</sub> &minus; P<sub>L</sub></span><span class="me-den">&rho; g</span></span></strong><br>
          <strong>Worked Example:</strong> Bottom gauge reading <strong>P = 24.5 kPa</strong> in water (&rho; = 1000 kg/m<sup>3</sup>):<br>
          <strong>h = <span class="me-frac"><span class="me-num">24,500</span><span class="me-den">1000 &times; 9.81</span></span> = 2.5 m</strong>
        </div>
      `
    },
    {
      heading: '2. Wet/Dry Reference Legs, Zero Suppression/Elevation & Density Fix',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Dry vs. Wet Leg:</strong> Condensing vapours (like boiler steam) fill the vertical LP impulse leg with condensate (a <strong>wet leg</strong>) instead of gas (a <strong>dry leg</strong>), exerting constant static head against the LP side.</li>
          <li><strong>Zero Suppression:</strong> When the transmitter sits below the tank bottom datum, static pipe head adds positive bias at zero tank level—subtract this extra head (suppress zero).</li>
          <li><strong>Zero Elevation:</strong> When a wet reference leg fills above datum, LP pressure exceeds HP at empty tank—add fixed positive elevation bias (elevate zero).</li>
          <li><strong>Density Compensation:</strong> Because hydrostatic head shifts with fluid density &rho; (and temperature), mount a <strong>second DP cell</strong> across a constant always-submerged height difference to measure &rho; continuously and divide out density drift.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Simple, rugged, ultra-reliable, zero moving parts inside the tank, and outputs ready remote electrical/pneumatic signals.</div>
        <div class="block-lim"><strong>Limitations:</strong> Sensitive to liquid density and temperature variations, impulse taps clog with sediment/slurries, and requires corrosion-resistant wetted diaphragms or seals.</div>
        <p><strong>Applications:</strong> Municipal water reservoirs, fuel depot tanks, steam boiler drums, and closed petrochemical process vessels.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Open vs Closed:</strong> Open = bottom gauge vented to atm; Closed = DP cell HP (bottom) minus LP (gas space).',
      '<strong>Mounting Corrections:</strong> Transmitter below tank -> Zero Suppression; Filled wet LP leg -> Zero Elevation.',
      '<strong>Density Fix:</strong> Second DP cell across fixed always-wet height continuously compensates ρ.'
    ],
    equations: 'Open: h = P/(ρg) | Closed: h = (PH − PL)/(ρg) | Ex: 24500/(1000×9.81) = 2.5 m',
    bullets: [
      'Zero moving parts in tank, remote 4–20 mA signal.',
      'Affected by density/temp swings, tap clogging, corrosion.'
    ]
  },
  memory: {
    mnemonic: 'Bottom minus top.',
    expansion: [
      'Bottom port goes to HP side (liquid + gas pressure)',
      'Top port goes to LP side (gas pressure alone)',
      'Subtracting HP − LP cancels vessel gas pressure cleanly leaving h = (PH − PL)/(ρg)'
    ],
    story: 'Imagine weighing a bucket of water in a pressurised room: measure pressure at the bottom of the water, subtract room ceiling pressure at the top, and you know the exact water depth!',
    flow: 'HP Bottom − LP Top -> DP Diaphragm Deflects -> h = (PH − PL)/(ρg)',
    revise30s: [
      '24.5 kPa water head -> 24,500/(1000×9.81) = 2.5 m.',
      'Below tank bottom = zero suppression; wet LP leg = zero elevation.',
      '2nd DP cell across fixed height handles changing liquid density.'
    ]
  },
  flashcards: [
    { front: 'Compute open-tank water depth when bottom gauge reads 24.5 kPa.', back: 'h = P/(ρg) = 24,500 / (1000 × 9.81) = 2.5 m.' },
    { front: 'Differentiate Zero Suppression and Zero Elevation in DP level transmitters.', back: 'Zero Suppression subtracts positive static leg head when the transmitter sits below the bottom datum. Zero Elevation compensates a negative zero signal when a wet LP leg exceeds HP at empty level.' },
    { front: 'How does a hydrostatic setup handle closed pressurized vessels and changing fluid density?', back: 'A DP cell subtracts LP gas pressure from HP bottom pressure: h = (PH − PL)/(ρg). Adding a second DP cell across a fixed always-submerged height continuously measures density ρ.' }
  ],
  quiz: [
    {
      q: 'What is the water height above a tank gauge reading 24.5 kPa (ρ = 1000 kg/m³)?',
      options: ['0.25 m', '2.5 m', '5.0 m', '24.5 m'],
      answer: 1,
      explain: 'h = 24,500 / (1000 × 9.81) = 2.497 ≈ 2.5 m.'
    },
    {
      q: 'Why must Zero Elevation be applied on a steam boiler drum fitted with a wet condensate LP reference leg?',
      options: ['LP pressure exceeds HP at low water level, creating a negative DP zero', 'Steam boils the mercury gauge', 'Open tank has no gas pressure', 'Density stays infinite'],
      answer: 0,
      explain: 'A full wet LP leg presses down harder than an empty drum, making HP − LP negative unless elevated zero shifts the range.'
    }
  ],
  selfTest: [
    { q: 'Explain open vs closed tank hydrostatic level measurement with equations and the 2.5 m numerical.', a: 'Open: P=ρgh vented to air. Closed: DP cell HP bottom, LP top gas -> h=(PH−PL)/(ρg). Ex: 24,500/(1000×9.81) = 2.5 m.' },
    { q: 'Explain wet/dry reference legs, zero suppression, zero elevation, and density compensation.', a: 'Wet leg holds condensate; below-tank mounting needs zero suppression; wet LP leg needs zero elevation; 2nd DP cell over fixed height tracks ρ.' },
    { q: 'List advantages, limitations, and applications of hydrostatic level measurement.', a: 'Merits: simple, reliable, no internal moving parts, remote signal. Limits: ρ/T error, tap clogging, corrosion. Uses: water, fuel, process vessels.' }
  ],
  commonMistakes: [
    'Reversing Zero Suppression (below datum) and Zero Elevation (wet leg bias).',
    'Using an open-vented gauge instead of a DP cell on a closed pressurised tank.',
    'Writing P = 24.5 instead of 24,500 Pa when solving h = P/(ρg).'
  ]
});
