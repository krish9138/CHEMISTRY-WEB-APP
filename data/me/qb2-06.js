window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q6',
  unit: 'QB-2',
  code: 'QB2-Q6',
  marks: 8,
  title: 'Orifice Meter (Derivation, Installation & Venturi Comparison)',
  keywords: 'orifice plate sharp edge bevel downstream flanges streamlines vena contracta pressure taps U-tube mercury x Cd 0.60 0.65 permanent loss venturi drain hole',
  diagrams: [
    {
      title: 'Concentric Sharp-Edged Orifice Meter with Mercury U-Tube Manometer',
      caption: 'Fig. 2.6: Orifice plate clamped between pipe flanges (downstream bevel) showing converging flow streamlines, vena contracta section, pressure taps, and mercury U-tube reading x',
      drawSteps: [
        'Draw the horizontal pipe section with bolted flanges clamping the sharp-edged concentric orifice plate (bevel facing downstream).',
        'Sketch smooth converging streamlines squeezing through opening A0 to reach minimum jet cross-section (Vena Contracta) slightly downstream.',
        'Add pressure tap 1 upstream and tap 2 at the vena contracta, piping downward to a U-tube differential manometer.',
        'Fill the U-tube bottom with shaded mercury showing differential column reading x.',
        'Label all 11 specified components and discharge formula.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb206-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb206-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">ORIFICE METER FOR PIPE FLOW MEASUREMENT</text>

        <!-- Step 1: Pipe, Flanges & Beveled Orifice Plate -->
        <g data-step="1">
          <!-- Main horizontal pipe walls -->
          <rect x="64" y="114" width="772" height="16" fill="url(#qb206-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="64" y="256" width="772" height="16" fill="url(#qb206-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="64" y="130" width="772" height="126" fill="#ccfbf1" fill-opacity="0.35"/>
          <!-- Pipe Centerline -->
          <line x1="64" y1="193" x2="836" y2="193" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="10,5"/>
          <!-- Upstream & Downstream Flanges -->
          <rect x="336" y="90" width="22" height="40" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="336" y="256" width="22" height="40" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="366" y="90" width="22" height="40" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="366" y="256" width="22" height="40" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Concentric Orifice Plate with 45 deg downstream bevel -->
          <polygon points="358,94 366,94 366,170 358,158" fill="#d97706" stroke="#0f172a" stroke-width="1.8"/>
          <polygon points="358,292 366,292 366,216 358,228" fill="#d97706" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Flow arrows in pipe -->
          <line x1="94" y1="193" x2="178" y2="193" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb206-arr)"/>
          <line x1="726" y1="193" x2="806" y2="193" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb206-arr)"/>
        </g>

        <!-- Step 2: Streamlines & Vena Contracta -->
        <g data-step="2">
          <!-- Upper streamlines -->
          <path d="M 140 148 Q 315 148 362 162 Q 420 172 456 172 Q 535 172 670 148" fill="none" stroke="#0284C7" stroke-width="2"/>
          <path d="M 140 170 Q 300 170 362 178 Q 420 183 456 183 Q 535 183 670 170" fill="none" stroke="#0284C7" stroke-width="1.8"/>
          <!-- Lower streamlines -->
          <path d="M 140 238 Q 315 238 362 224 Q 420 214 456 214 Q 535 214 670 238" fill="none" stroke="#0284C7" stroke-width="2"/>
          <path d="M 140 216 Q 300 216 362 208 Q 420 203 456 203 Q 535 203 670 216" fill="none" stroke="#0284C7" stroke-width="1.8"/>
          <!-- Eddy / Turbulence swirls behind plate -->
          <circle cx="400" cy="146" r="8" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
          <circle cx="400" cy="240" r="8" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
          <!-- Vena Contracta dashed marker -->
          <line x1="452" y1="158" x2="452" y2="228" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
        </g>

        <!-- Step 3: Pressure Taps & U-Tube Manometer -->
        <g data-step="3">
          <!-- Tap 1 upstream (p1) & Tap 2 at vena contracta (p2) -->
          <polyline points="248,272 248,342 356,342 356,432" fill="none" stroke="#0f172a" stroke-width="7"/>
          <polyline points="248,272 248,342 356,342 356,432" fill="none" stroke="#ccfbf1" stroke-width="3.5"/>
          <polyline points="452,272 452,342 422,342 422,432" fill="none" stroke="#0f172a" stroke-width="7"/>
          <polyline points="452,272 452,342 422,342 422,432" fill="none" stroke="#ccfbf1" stroke-width="3.5"/>
          <!-- U-Tube bottom -->
          <path d="M 356 432 A 33 33 0 0 0 422 432" fill="none" stroke="#0f172a" stroke-width="7"/>
          <path d="M 356 432 A 33 33 0 0 0 422 432" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        </g>

        <!-- Step 4: Mercury Level & Dimension x -->
        <g data-step="4">
          <!-- Mercury column: left low y=428, right high y=366 -->
          <path d="M 356 428 L 356 432 A 33 33 0 0 0 422 432 L 422 366" fill="none" stroke="#475569" stroke-width="4.2"/>
          <line x1="360" y1="428" x2="482" y2="428" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="426" y1="366" x2="482" y2="366" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="474" y1="370" x2="474" y2="424" stroke="#d97706" stroke-width="2.2" marker-start="url(#qb206-arr)" marker-end="url(#qb206-arr)"/>
          <text x="486" y="402" font-size="13" font-weight="700" fill="#b45309">x (Hg)</text>

          <rect x="546" y="346" width="322" height="114" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="707" y="372" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Q = Cd·A0·A1·&radic;(2gh) / &radic;(A1&sup2; &minus; A0&sup2;)</text>
          <text x="707" y="396" text-anchor="middle" font-size="11.5" font-weight="600">h = (p1 &minus; p2)/(&rho;g) = x (Sm/S &minus; 1)</text>
          <text x="707" y="418" text-anchor="middle" font-size="11" fill="#dc2626">Cd &asymp; 0.60–0.65 | Large Permanent Loss</text>
          <text x="707" y="438" text-anchor="middle" font-size="10.5" fill="#475569">Venturi comparison: Cd &asymp; 0.98 (low loss, high cost)</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="78" y="82" width="120" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="138" y="98" text-anchor="middle" fill="#0F766E">Pipe Flow (A1, p1)</text>
          </g>
          <g class="svg-label-item">
            <line x1="362" y1="90" x2="362" y2="66" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="304" y="46" width="140" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="374" y="61" text-anchor="middle">Bolted Pipe Flanges</text>
          </g>
          <g class="svg-label-item">
            <line x1="362" y1="164" x2="286" y2="74" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="148" y="54" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="217" y="70" text-anchor="middle" fill="#b45309">Orifice Plate (A0)</text>
          </g>
          <g class="svg-label-item">
            <line x1="365" y1="224" x2="466" y2="74" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="456" y="50" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="531" y="66" text-anchor="middle">Downstream Bevel</text>
          </g>
          <g class="svg-label-item">
            <line x1="452" y1="158" x2="554" y2="104" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="556" y="88" width="154" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="633" y="104" text-anchor="middle" fill="#dc2626">Vena Contracta (A2)</text>
          </g>
          <g class="svg-label-item">
            <line x1="258" y1="156" x2="224" y2="296" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="88" y="302" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="164" y="318" text-anchor="middle">Upstream Tap (p1)</text>
          </g>
          <g class="svg-label-item">
            <line x1="452" y1="306" x2="532" y2="306" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="534" y="294" width="160" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="614" y="310" text-anchor="middle">Vena Contracta Tap (p2)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="282" y="486" width="216" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="390" y="502" text-anchor="middle">U-Tube Mercury Manometer</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="576" y="152" width="124" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="638" y="167" text-anchor="middle" fill="#0284C7">Flow Streamlines</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: ORIFICE METER</text>
        <line x1="90" y1="130" x2="810" y2="130" stroke="#0f172a" stroke-width="3"/>
        <line x1="90" y1="260" x2="810" y2="260" stroke="#0f172a" stroke-width="3"/>
        <line x1="360" y1="100" x2="360" y2="175" stroke="#d97706" stroke-width="6"/>
        <line x1="360" y1="215" x2="360" y2="290" stroke="#d97706" stroke-width="6"/>
        <path d="M 150 155 Q 320 155 445 178 Q 520 178 680 155" fill="none" stroke="#0284C7" stroke-width="2"/>
        <path d="M 150 235 Q 320 235 445 212 Q 520 212 680 235" fill="none" stroke="#0284C7" stroke-width="2"/>
        <line x1="445" y1="165" x2="445" y2="225" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
        <polyline points="240,260 240,340 350,340 350,430 420,430 420,340 445,340 445,260" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <text x="445" y="150" font-size="12" font-weight="700" fill="#dc2626">Vena Contracta</text>
        <text x="385" y="458" text-anchor="middle" font-weight="700">Mercury x = h / (Sm/S - 1)</text>
        <text x="450" y="502" text-anchor="middle" font-size="14" font-weight="700">Q = Cd·A0·A1·&radic;(2gh) / &radic;(A1&sup2; - A0&sup2;)  (Cd &asymp; 0.60–0.65)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle & Construction',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Placing a concentric restriction inside a flowing pipe increases fluid velocity and drops static pressure (Bernoulli's theorem paired with Continuity). Volumetric discharge follows directly from the measured differential pressure.
        </div>
        <h4>Construction</h4>
        <ul>
          <li>A thin, sharp-edged concentric <strong>orifice plate</strong> (opening area <em>A<sub>0</sub></em>) machined with a 45&deg; <strong>bevel facing downstream</strong>, clamped concentrically between bolted pipe flanges.</li>
          <li>Two pressure tappings: one upstream (where pipe area is <em>A<sub>1</sub></em>, pressure <em>p<sub>1</sub></em>) and a second just downstream near the <strong>vena contracta</strong> (pressure <em>p<sub>2</sub></em>).</li>
          <li>A differential U-tube mercury manometer (reading column difference <em>x</em>) or differential pressure transmitter.</li>
        </ul>
      `
    },
    {
      heading: '2. Working & Discharge Equation Derivation',
      icon: '&#129518;',
      html: `
        <p><strong>Working:</strong> Fluid streamlines converge as they pass through the sharp orifice opening and contract further slightly downstream to form a minimum jet cross-section—the <strong>vena contracta</strong> (area <em>A<sub>2</sub> = C<sub>c</sub>&middot;A<sub>0</sub></em>)—before expanding back to fill the pipe. The U-tube manometer measures the pressure difference (<em>p<sub>1</sub> &minus; p<sub>2</sub></em>).</p>
        <div class="me-eq">
          Bernoulli (horizontal pipe): &nbsp;
          <span class="me-frac"><span class="me-num">p<sub>1</sub></span><span class="me-den">&rho;g</span></span> +
          <span class="me-frac"><span class="me-num">V<sub>1</sub>&sup2;</span><span class="me-den">2g</span></span> =
          <span class="me-frac"><span class="me-num">p<sub>2</sub></span><span class="me-den">&rho;g</span></span> +
          <span class="me-frac"><span class="me-num">V<sub>2</sub>&sup2;</span><span class="me-den">2g</span></span>
          &nbsp;&nbsp;&amp;&nbsp;&nbsp; Continuity: A<sub>1</sub>V<sub>1</sub> = A<sub>2</sub>V<sub>2</sub><br>
          Differential pressure head: &nbsp; h = <span class="me-frac"><span class="me-num">p<sub>1</sub> &minus; p<sub>2</sub></span><span class="me-den">&rho;g</span></span> = x (<span class="me-frac"><span class="me-num">S<sub>m</sub></span><span class="me-den">S</span></span> &minus; 1)<br>
          With vena contracta A<sub>2</sub> = C<sub>c</sub>A<sub>0</sub> and frictional losses absorbed into <strong>C<sub>d</sub></strong>:<br>
          <strong>Q = <span class="me-frac"><span class="me-num">C<sub>d</sub> &middot; A<sub>0</sub> &middot; A<sub>1</sub> &middot; <span class="me-sqrt"><span class="me-rad-sym">&radic;</span><span class="me-rad">(2 g h)</span></span></span><span class="me-den"><span class="me-sqrt"><span class="me-rad-sym">&radic;</span><span class="me-rad">(A<sub>1</sub>&sup2; &minus; A<sub>0</sub>&sup2;)</span></span></span></span></strong>
          &nbsp;&nbsp;(where typically <strong>C<sub>d</sub> &asymp; 0.60 – 0.65</strong>)
        </div>
      `
    },
    {
      heading: '3. Permanent Loss, Installation, Venturi Comparison & Uses',
      icon: '&#128295;',
      html: `
        <ul>
          <li><strong>Permanent Pressure Loss:</strong> Because violent eddies and turbulence form after the sharp plate instead of smooth deceleration, much of the differential pressure is <em>not</em> recovered—often exceeding half of <em>&Delta;p</em>.</li>
          <li><strong>Installation Rules:</strong> Requires long straight horizontal pipe runs upstream and downstream to ensure uniform velocity profile; mount the plate strictly concentric with the <strong>bevel facing downstream</strong>; include a small bottom drain hole if liquid condensate or entrained gas could accumulate.</li>
          <li><strong>Comparison with Venturimeter:</strong> A <em>Venturimeter</em> uses a smooth converging-diverging cone giving <strong>C<sub>d</sub> &asymp; 0.98</strong> and very small permanent head loss, whereas an orifice plate is short, compact, and far cheaper.</li>
        </ul>
        <div class="block-adv"><strong>Advantages:</strong> Very inexpensive, simple, zero moving parts, compact footprint between standard flanges, easy plate replacement for range changes.</div>
        <div class="block-lim"><strong>Limitations:</strong> Large permanent pressure loss (high pumping cost), sharp edge wears/erodes over time, low turndown rangeability (~3:1–4:1 due to square-root scale), needs straight pipe runs, clogs with suspended solids.</div>
        <p><strong>Applications:</strong> Municipal water mains, steam lines, natural gas pipelines, and refinery oil streams.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Setup:</strong> Sharp-edged concentric plate (downstream bevel) + flanges + upstream & vena contracta taps + U-tube.',
      '<strong>Loss:</strong> &gt;50% permanent head loss from downstream eddies; Cd &asymp; 0.60–0.65.',
      '<strong>Vs. Venturi:</strong> Venturi Cd &asymp; 0.98 &amp; tiny loss, but long and costly.'
    ],
    equations: 'Q = Cd·A0·A1·√(2gh) / √(A1² - A0²) | h = (p1 - p2)/(ρg) = x(Sm/S - 1) | Cd ≈ 0.60–0.65',
    bullets: [
      'Vena contracta A2 = Cc·A0 sits just downstream of the orifice plate.',
      'Install on straight run, concentric, bevel downstream (+ condensate drain hole).'
    ]
  },
  memory: {
    mnemonic: 'Cheap plate, big loss, Cd 0.6.',
    expansion: [
      'Cheap plate — Thin sharp orifice bolted cleanly between pipe flanges',
      'Big loss — Downstream turbulence wastes >50% pressure head permanently',
      'Cd 0.6 — Discharge coefficient ≈ 0.60–0.65 (vs Venturi 0.98)'
    ],
    story: 'Pinching a garden hose with a flat washer makes water spray through a narrow waist (Vena Contracta) and churn violently afterward — cheap and simple, but wastes pump energy!',
    flow: 'A1, p1 -> Orifice A0 (Bevel Downstream) -> Vena Contracta A2, p2 -> Mercury x -> Q = Cd·A0·A1·√(2gh)/√(A1²-A0²)',
    revise30s: [
      'h = x(Sm/S - 1) when manometer fluid Sm > fluid S.',
      'Limits: large loss, edge wear, low rangeability, straight run needed.',
      'Use bottom drain hole in orifice plate for condensate.'
    ]
  },
  flashcards: [
    { front: 'Write the orifice meter volumetric discharge formula and manometer head h.', back: 'Q = Cd·A0·A1·√(2gh) / √(A1² - A0²), where h = x(Sm/S - 1) and Cd ≈ 0.60–0.65.' },
    { front: 'Where is the bevel on a sharp-edged orifice plate positioned and why is there a vena contracta?', back: 'Bevel faces downstream. Converging streamlines cannot turn 90° sharply at the edge, so the jet continues contracting downstream to a minimum area (vena contracta).' },
    { front: 'Compare Orifice meter vs. Venturimeter on Cd, pressure loss, and cost.', back: 'Orifice: Cd ≈ 0.60–0.65, large permanent loss, very cheap/compact. Venturi: Cd ≈ 0.98, very low loss, long/costly.' }
  ],
  quiz: [
    {
      q: 'In an orifice meter installation, which direction should the bevelled edge of the orifice plate face?',
      options: ['Upstream', 'Downstream', 'Sideways toward the manometer', 'Alternates with fluid density'],
      answer: 1,
      explain: 'The sharp square edge faces upstream while the 45° bevel faces downstream.'
    },
    {
      q: 'What is the typical coefficient of discharge Cd for a standard sharp-edged orifice meter?',
      options: ['0.98', '0.60 to 0.65', '0.25', '1.40'],
      answer: 1,
      explain: 'Because of jet contraction (Cc) and downstream losses, Cd is roughly 0.60–0.65 (vs ~0.98 for a Venturimeter).'
    }
  ],
  selfTest: [
    { q: 'Derive the discharge formula Q from Bernoulli and Continuity.', a: 'Combine p1/ρg + V1²/2g = p2/ρg + V2²/2g with A1V1 = A2V2, put h = (p1-p2)/ρg and A2 = CcA0, and absorb Cc and velocity loss into Cd to yield Q = Cd·A0·A1·√(2gh)/√(A1² - A0²).' },
    { q: 'Why does an orifice meter suffer high permanent pressure loss?', a: 'Sudden expansion downstream of the sharp plate generates turbulent eddies instead of smooth gradual pressure recovery.' },
    { q: 'State four orifice installation requirements.', a: 'Long straight upstream/downstream pipe, strictly concentric plate alignment, bevel facing downstream, and a bottom drain hole for condensate when needed.' }
  ],
  commonMistakes: [
    'Facing the plate bevel upstream instead of downstream.',
    'Placing the downstream pressure tap inside the plate instead of near the vena contracta.',
    'Writing Cd ≈ 0.98 (that is Venturimeter; Orifice Cd ≈ 0.60–0.65).'
  ]
});
