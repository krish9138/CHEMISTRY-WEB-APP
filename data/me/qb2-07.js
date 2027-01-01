window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q7',
  unit: 'QB-2',
  code: 'QB2-Q7',
  marks: 7,
  title: 'Pitot Tube & Pitot-Static Velocity Measurement',
  keywords: 'Pitot tube stagnation pressure kinetic head piezometer static tap ho hs delta h Cv 0.98 Pitot-static concentric traverse 1.94 m/s aircraft wind tunnel',
  diagrams: [
    {
      title: 'Pitot Tube Stagnation Measurement & Concentric Pitot-Static Probe',
      caption: 'Fig. 2.7: (a) Piezometer (static head hs) and L-shaped Pitot tube (stagnation head ho) showing kinetic head Δh = V²/2g; (b) Concentric Pitot-static tube inset',
      drawSteps: [
        'Draw the flowing pipe/open channel wall with horizontal fluid velocity arrows V from left to right.',
        'Insert the vertical Static Tap / Piezometer tube on the left showing liquid rising to static head hs.',
        'Insert the bent L-shaped Pitot tube downstream with its open nose facing directly upstream at the stagnation point, rising to ho.',
        'Mark the vertical difference Δh = ho - hs and draw the Concentric Pitot-Static tube inset on the right.',
        'Label all 10+ specified elements and worked example clearly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb207-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb207-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">PITOT TUBE &amp; PITOT-STATIC VELOCITY MEASUREMENT</text>

        <!-- Left: Main Channel / Pipe -->
        <g data-step="1">
          <rect x="44" y="274" width="510" height="16" fill="url(#qb207-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="44" y="424" width="510" height="16" fill="url(#qb207-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="44" y="290" width="510" height="134" fill="#ccfbf1" fill-opacity="0.45"/>
          <!-- Flow Arrows V -->
          <line x1="76" y1="322" x2="174" y2="322" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb207-arr)"/>
          <line x1="76" y1="357" x2="210" y2="357" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb207-arr)"/>
          <line x1="76" y1="392" x2="174" y2="392" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb207-arr)"/>
        </g>

        <!-- Step 2: Piezometer (Static Head hs) -->
        <g data-step="2">
          <rect x="190" y="128" width="18" height="162" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <rect x="191" y="206" width="16" height="84" fill="#0284C7" fill-opacity="0.5"/>
          <line x1="186" y1="206" x2="432" y2="206" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="5,3"/>
          <!-- Reference pipe centerline level dashed -->
          <line x1="166" y1="290" x2="444" y2="290" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,3"/>
          <line x1="160" y1="206" x2="160" y2="288" stroke="#0284C7" stroke-width="2" marker-start="url(#qb207-arr)" marker-end="url(#qb207-arr)"/>
        </g>

        <!-- Step 3: L-Shaped Pitot Tube (Total Head ho) -->
        <g data-step="3">
          <path d="M 358 364 L 402 364 Q 422 364 422 344 L 422 86 L 404 86 L 404 342 Q 404 348 398 348 L 358 348 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <!-- Liquid inside Pitot rising up to y=126 (ho) -->
          <path d="M 358 362 L 402 362 Q 420 362 420 344 L 420 126 L 406 126 L 406 344 Q 406 350 398 350 L 358 350 Z" fill="#d97706" fill-opacity="0.45"/>
          <!-- Stagnation Point dot -->
          <circle cx="356" cy="356" r="5" fill="#dc2626"/>
          <line x1="406" y1="126" x2="470" y2="126" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5,3"/>
          <line x1="454" y1="128" x2="454" y2="288" stroke="#b45309" stroke-width="2" marker-start="url(#qb207-arr)" marker-end="url(#qb207-arr)"/>
        </g>

        <!-- Step 4: Delta h & Concentric Pitot-Static Inset -->
        <g data-step="4">
          <line x1="330" y1="126" x2="404" y2="126" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,2"/>
          <line x1="340" y1="130" x2="340" y2="202" stroke="#dc2626" stroke-width="2.4" marker-start="url(#qb207-arr)" marker-end="url(#qb207-arr)"/>
          <text x="322" y="170" text-anchor="end" font-size="13" font-weight="700" fill="#dc2626">&Delta;h = V&sup2;/2g</text>

          <!-- Concentric Pitot-Static Inset on Right -->
          <rect x="576" y="74" width="298" height="252" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="725" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Concentric Pitot-Static Tube</text>
          <!-- Outer casing rounded nose + side holes -->
          <path d="M 852 162 L 664 162 Q 618 162 618 190 Q 618 218 664 218 L 852 218" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <!-- Inner total pressure tube -->
          <rect x="618" y="182" width="234" height="16" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Side static holes -->
          <circle cx="712" cy="162" r="3.5" fill="#0284C7"/>
          <circle cx="742" cy="162" r="3.5" fill="#0284C7"/>
          <circle cx="712" cy="218" r="3.5" fill="#0284C7"/>
          <circle cx="742" cy="218" r="3.5" fill="#0284C7"/>
          <line x1="590" y1="190" x2="614" y2="190" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb207-arr)"/>
          <text x="725" y="256" text-anchor="middle" font-size="11" font-weight="600">Inner nose = Total P | Outer holes = Static P</text>
          <text x="725" y="278" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">V = Cv·&radic;(2&Delta;p / &rho;)</text>

          <!-- Formula Box Bottom Right -->
          <rect x="576" y="348" width="298" height="106" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="725" y="374" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">V = Cv &middot; &radic;(2g &Delta;h) &nbsp;(Cv &asymp; 0.98)</text>
          <text x="725" y="398" text-anchor="middle" font-size="11.5">Q = A &middot; V(avg via radial traverse)</text>
          <text x="725" y="422" text-anchor="middle" font-size="11" fill="#475569">Ex: &Delta;h = 0.2 m &rarr; V = 0.98&radic;(2&times;9.81&times;0.2) = 1.94 m/s</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="42" y="294" width="110" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="97" y="309" text-anchor="middle" fill="#0F766E">Pipe / Duct Flow V</text>
          </g>
          <g class="svg-label-item">
            <line x1="199" y1="128" x2="199" y2="96" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="118" y="72" width="154" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="195" y="88" text-anchor="middle" fill="#0284C7">Piezometer (Static Tap)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="112" y="236" width="44" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="134" y="251" text-anchor="middle" fill="#0284C7">hs</text>
          </g>
          <g class="svg-label-item">
            <line x1="414" y1="86" x2="414" y2="68" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="358" y="48" width="124" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="420" y="64" text-anchor="middle" fill="#b45309">L-Pitot Tube</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="462" y="198" width="46" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="485" y="214" text-anchor="middle" fill="#b45309">ho</text>
          </g>
          <g class="svg-label-item">
            <line x1="354" y1="360" x2="310" y2="454" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="236" y="454" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="308" y="470" text-anchor="middle" fill="#dc2626">Stagnation Point (V=0)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="630" y="122" width="136" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="698" y="137" text-anchor="middle" fill="#0284C7">Static Holes</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="772" y="290" width="90" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="817" y="305" text-anchor="middle" fill="#b45309">Total Tap</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: PITOT TUBE</text>
        <line x1="60" y1="270" x2="540" y2="270" stroke="#0f172a" stroke-width="3"/>
        <line x1="60" y1="410" x2="540" y2="410" stroke="#0f172a" stroke-width="3"/>
        <rect x="190" y="150" width="16" height="120" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="170" y1="210" x2="460" y2="210" stroke="#0284C7" stroke-width="1.6" stroke-dasharray="4,3"/>
        <polyline points="350,340 410,340 410,100" fill="none" stroke="#0f172a" stroke-width="10"/>
        <polyline points="350,340 410,340 410,100" fill="none" stroke="#fef3c7" stroke-width="6"/>
        <line x1="360" y1="140" x2="460" y2="140" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
        <circle cx="348" cy="340" r="5" fill="#dc2626"/>
        <text x="198" y="135" text-anchor="middle" font-weight="700">Piezometer (hs)</text>
        <text x="410" y="88" text-anchor="middle" font-weight="700">Pitot (ho)</text>
        <text x="470" y="180" font-size="13" font-weight="700" fill="#dc2626">&Delta;h = V&sup2;/2g</text>
        <text x="680" y="210" text-anchor="middle" font-size="14" font-weight="700">V = Cv &middot; &radic;(2g&Delta;h)</text>
        <text x="680" y="245" text-anchor="middle" font-size="12">Pitot-Static: V = Cv&radic;(2&Delta;p/&rho;)</text>
        <text x="680" y="280" text-anchor="middle" font-size="12">Q = A &middot; V(avg traverse)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Pitot-Static Tube',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Stagnation Head):</strong> When flowing fluid is brought smoothly to rest (<em>V = 0</em>) at the upstream-facing mouth of a Pitot tube (the <em>stagnation point</em>), its local kinetic head converts directly into pressure head rise.
        </div>
        <h4>Construction</h4>
        <ul>
          <li>An L-shaped slender tube bent at 90&deg; with its open nozzle pointed straight into the oncoming flow.</li>
          <li>A wall <strong>piezometer</strong> or static pressure tap connected at the same pipe cross-section to sense static head <em>h<sub>s</sub></em>.</li>
          <li><strong>Pitot-Static Tube (Combined Probe):</strong> Two concentric tubes—the inner tube nose senses total stagnation pressure while small side holes along the outer sleeve sense static pressure, enabling a single compact probe to drive one differential manometer directly.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Equations, Traverse & Numerical Example',
      icon: '&#129518;',
      html: `
        <p><strong>Working:</strong> Fluid rises inside the wall piezometer to static head <strong>h<sub>s</sub></strong>, while inside the Pitot tube it climbs higher to total stagnation head <strong>h<sub>o</sub></strong>.</p>
        <div class="me-eq">
          h<sub>o</sub> = h<sub>s</sub> + <span class="me-frac"><span class="me-num">V&sup2;</span><span class="me-den">2g</span></span>
          &nbsp;&rArr;&nbsp; &Delta;h = h<sub>o</sub> &minus; h<sub>s</sub> = <span class="me-frac"><span class="me-num">V&sup2;</span><span class="me-den">2g</span></span><br>
          Local velocity: &nbsp; <strong>V = C<sub>v</sub> &middot; <span class="me-sqrt"><span class="me-rad-sym">&radic;</span><span class="me-rad">(2 g &Delta;h)</span></span></strong>
          &nbsp;(Pitot-static: V = C<sub>v</sub> &middot; <span class="me-sqrt"><span class="me-rad-sym">&radic;</span><span class="me-rad">(2 &Delta;p / &rho;)</span></span>), &nbsp; <strong>C<sub>v</sub> &asymp; 0.98</strong><br>
          Pipe / Duct Flow Rate: &nbsp; <strong>Q = A &middot; V<sub>average</sub></strong>
        </div>
        <ul>
          <li><strong>Radial Traverse:</strong> Because a Pitot tube measures only <em>point velocity</em> at the nose, average flow velocity <em>V<sub>average</sub></em> is determined by traversing the probe across several equal-area radial positions.</li>
        </ul>
        <div class="block-def">
          <strong>Worked Example:</strong> In water flow with &Delta;h = 0.2 m and C<sub>v</sub> = 0.98:<br>
          <strong>V = 0.98 &times; &radic;(2 &times; 9.81 &times; 0.2) = 0.98 &times; 1.981 = 1.94 m/s</strong>.
        </div>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Very low cost, compact dimensions, negligible permanent pressure loss across the duct, and quick insertion/removal without breaking pipe flanges.</div>
        <div class="block-lim"><strong>Limitations:</strong> Measures local point velocity only (requires traverse for total Q), generates tiny unreadable &Delta;h at very low velocities, sensitive to yaw alignment with flow streamlines, and small tip/static holes block easily with dirt or suspended particles.</div>
        <p><strong>Applications:</strong> Aircraft airspeed indicators, HVAC ventilation ducts, aerodynamic wind tunnels, and open river/channel velocity gauging.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Principle:</strong> Stagnation stops flow at mouth -> kinetic head V²/2g becomes pressure rise Δh.',
      '<strong>Pitot-Static:</strong> Inner nose = total pressure; outer side holes = static pressure.',
      '<strong>Traverse:</strong> Point velocity sensor -> sample multiple radii for average V in Q = A·V_avg.'
    ],
    equations: 'ho = hs + V²/(2g) | V = Cv·√(2gΔh) = Cv·√(2Δp/ρ) | Cv ≈ 0.98 | Δh=0.2 m → V = 1.94 m/s',
    bullets: [
      'Negligible pressure loss; cheap and easy to insert.',
      'Limits: point reading only, poor at low speeds, sensitive to alignment, clogs with dirt.'
    ]
  },
  memory: {
    mnemonic: 'Stop the flow, see the head.',
    expansion: [
      'Stop fluid smoothly at the upstream tip (stagnation point, V = 0)',
      'Extra rise Δh = ho - hs equals kinetic head V² / 2g',
      'V = Cv·√(2gΔh) with Cv ≈ 0.98; traverse section for Q = A·Vavg'
    ],
    story: 'Stick an L-straw facing an incoming water stream: moving water crashes gently to a halt inside the tip and pushes the water level higher by Δh = V²/2g!',
    flow: 'Flow V -> Stagnation Tip (ho) vs Static Tap (hs) -> Δh = V²/2g -> V = Cv·√(2gΔh)',
    revise30s: [
      'Example: Δh = 0.2 m in water -> V = 0.98√(2×9.81×0.2) = 1.94 m/s.',
      'Pitot-static combines total nose + outer static holes in one probe.',
      'Applications: aircraft airspeed, wind tunnels, HVAC ducts, rivers.'
    ]
  },
  flashcards: [
    { front: 'Compute velocity in water when Pitot Δh = 0.2 m and Cv = 0.98.', back: 'V = 0.98 × √(2 × 9.81 × 0.2) = 0.98 × 1.981 = 1.94 m/s.' },
    { front: 'How does a combined Pitot-static tube work?', back: 'Two concentric tubes: the inner nose port senses total stagnation pressure, while side holes on the outer sleeve sense static pressure, giving Δp directly.' },
    { front: 'Why must a Pitot tube be traversed across a pipe to find total flow rate Q?', back: 'A Pitot tube reads only local point velocity; pipe flow varies radially from wall to centreline, so readings at multiple radial stations give V(avg) for Q = A·V(avg).' }
  ],
  quiz: [
    {
      q: 'If water velocity V = 1.94 m/s is measured using Δh = 0.2 m and Cv = 0.98, what physical quantity does Δh represent?',
      options: ['Frictional pipe drop', 'Kinetic velocity head V² / 2g converted into stagnation rise', 'Mercury density error', 'Cavity height'],
      answer: 1,
      explain: 'Stagnation turns V²/2g directly into a measurable differential column Δh = ho - hs.'
    },
    {
      q: 'Which is a major disadvantage of a standard Pitot tube in dirty slurry pipelines?',
      options: ['Massive permanent pressure drop', 'Tip and static side holes clog easily with suspended dirt', 'Needs 24V excitation', 'Works only above 1000 MPa'],
      answer: 1,
      explain: 'Small stagnation openings and static side ports foul rapidly with dirt or slurries.'
    }
  ],
  selfTest: [
    { q: 'Derive V = Cv·√(2gΔh) and solve the Δh = 0.2 m water numerical.', a: 'ho = hs + V²/2g gives Δh = V²/2g; V = Cv·√(2gΔh). For Δh = 0.2 m, Cv = 0.98: V = 0.98√(3.924) = 1.94 m/s.' },
    { q: 'Describe the construction of a concentric Pitot-static probe.', a: 'An inner tube open at the nose measures total stagnation pressure, surrounded coaxially by an outer sleeve with side holes sensing static pressure.' },
    { q: 'State four advantages/limitations and four applications of Pitot tubes.', a: 'Merits: cheap, small, negligible pressure loss, easy insertion. Limits: point velocity only, small Δh at low speed, alignment sensitive, clogs. Uses: aircraft airspeed, ducts, wind tunnels, rivers.' }
  ],
  commonMistakes: [
    'Pointing the Pitot nozzle downstream instead of upstream into oncoming flow.',
    'Measuring ho from atmospheric zero rather than Δh = ho - hs relative to static head.',
    'Omitting the concentric Pitot-static probe description or traverse procedure for Q.'
  ]
});
