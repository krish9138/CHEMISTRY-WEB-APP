window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q6',
  unit: 'QB-1',
  code: 'QB1-Q6',
  marks: 8,
  title: 'Dynamic Characteristics of Measurement Systems',
  keywords: 'dynamic speed response time measuring lag retardation dead time fidelity dynamic error step ramp sinusoidal first order tau 63.2 second order damping zeta overshoot',
  diagrams: [
    {
      title: 'Standard Test Inputs & 1st / 2nd-Order Dynamic Responses',
      caption: 'Fig. 1.6: Step, ramp, and sinusoidal responses illustrating time constant τ (63.2%), ±2% settling band, steady ramp lag τ, overshoot, and phase lag',
      drawSteps: [
        'Draw Panel (a) Step Input & Response: dashed step input KA, 1st-order exponential curve reaching 63.2% at t = τ and 98% inside ±2% band at 4τ.',
        'Superimpose a 2nd-order underdamped response curve on Panel (a) showing Peak Overshoot.',
        'Draw Panel (b) Ramp Response: linear input curve and lagging instrument output separated vertically by dynamic error and horizontally by lag τ.',
        'Draw Panel (c) Sinusoidal Input & Response showing reduced amplitude ratio and phase shift angle φ.',
        'Label all dynamic parameters cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb106-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">DYNAMIC CHARACTERISTICS: STEP, RAMP &amp; SINUSOIDAL RESPONSES</text>

        <!-- Panel (a): Step Response -->
        <g data-step="1">
          <rect x="24" y="46" width="420" height="252" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="234" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">(a) Step Input: 1st-Order (&tau;) &amp; 2nd-Order (&zeta;, &omega;n)</text>
          <line x1="66" y1="262" x2="416" y2="262" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb106-arr)"/>
          <line x1="66" y1="262" x2="66" y2="86" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb106-arr)"/>
          <!-- Step target KA -->
          <polyline points="66,262 66,136 400,136" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5,3"/>
          <!-- Settling band +-2% -->
          <rect x="66" y="130" width="334" height="12" fill="#ccfbf1" fill-opacity="0.7"/>
          <!-- 1st order curve -->
          <path d="M 66 262 C 102 186, 152 146, 396 138" fill="none" stroke="#0F766E" stroke-width="2.6"/>
          <!-- 63.2% lines -->
          <line x1="132" y1="262" x2="132" y2="182" stroke="#0284C7" stroke-width="1.6" stroke-dasharray="4,3"/>
          <line x1="66" y1="182" x2="132" y2="182" stroke="#0284C7" stroke-width="1.6" stroke-dasharray="4,3"/>
          <circle cx="132" cy="182" r="4" fill="#0284C7"/>
        </g>

        <g data-step="2">
          <!-- 2nd-order underdamped curve with overshoot -->
          <path d="M 66 262 Q 112 104 166 102 Q 214 102 252 146 Q 288 130 330 137 L 396 136" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <line x1="166" y1="136" x2="166" y2="103" stroke="#dc2626" stroke-width="1.8"/>
        </g>

        <!-- Panel (b): Ramp Response -->
        <g data-step="3">
          <rect x="458" y="46" width="418" height="252" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="667" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">(b) Ramp Input (x = rt): Lag &amp; Dynamic Error</text>
          <line x1="504" y1="262" x2="848" y2="262" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb106-arr)"/>
          <line x1="504" y1="262" x2="504" y2="86" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb106-arr)"/>
          <!-- Ramp true input -->
          <line x1="504" y1="262" x2="800" y2="92" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6,3"/>
          <!-- Lagging response -->
          <path d="M 504 262 C 556 260, 624 234, 832 114" fill="none" stroke="#0F766E" stroke-width="2.6"/>
          <!-- Steady time lag tau horizontal & dynamic error vertical -->
          <line x1="680" y1="161" x2="752" y2="161" stroke="#d97706" stroke-width="2.2"/>
          <line x1="752" y1="161" x2="752" y2="120" stroke="#dc2626" stroke-width="2.2"/>
        </g>

        <!-- Panel (c): Sinusoidal Response -->
        <g data-step="4">
          <rect x="24" y="314" width="852" height="224" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="450" y="336" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">(c) Sinusoidal Input &amp; Response (Amplitude Attenuation &amp; Phase Lag &minus;tan<sup>&minus;1</sup>&omega;&tau;)</text>
          <line x1="72" y1="436" x2="840" y2="436" stroke="#0f172a" stroke-width="1.6" marker-end="url(#qb106-arr)"/>
          <line x1="72" y1="518" x2="72" y2="356" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb106-arr)"/>
          <!-- Sine input -->
          <path d="M 72 436 Q 132 344 192 436 T 312 436 T 432 436 T 552 436 T 672 436 T 792 436" fill="none" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,3"/>
          <!-- Lagged, attenuated output -->
          <path d="M 106 436 Q 166 368 226 436 T 346 436 T 466 436 T 586 436 T 706 436 T 826 436" fill="none" stroke="#0F766E" stroke-width="2.6"/>
          <line x1="132" y1="390" x2="132" y2="436" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
          <line x1="166" y1="402" x2="166" y2="436" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2"/>
          <line x1="132" y1="376" x2="166" y2="376" stroke="#d97706" stroke-width="2.2"/>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="148" y="76" width="128" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="212" y="91" text-anchor="middle" fill="#dc2626">Peak Overshoot</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="284" y="106" width="144" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="356" y="121" text-anchor="middle" fill="#0F766E">Settling Band (&plusmn;2%/&plusmn;5%)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="140" y="182" width="118" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="199" y="198" text-anchor="middle" fill="#0284C7">63.2% at t = &tau;</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="116" y="268" width="44" height="20" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="138" y="282" text-anchor="middle">t = &tau;</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="278" y="268" width="108" height="20" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="332" y="282" text-anchor="middle">t = 4&tau; (~98%)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="526" y="124" width="114" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="583" y="139" text-anchor="middle">Ramp Input (x=rt)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="628" y="168" width="106" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="681" y="183" text-anchor="middle" fill="#b45309">Steady Lag = &tau;</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="758" y="118" width="104" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="810" y="133" text-anchor="middle" fill="#dc2626">Dynamic Error</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="174" y="362" width="134" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="241" y="378" text-anchor="middle" fill="#b45309">Phase Lag &phi;</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="456" y="458" width="174" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="543" y="474" text-anchor="middle" fill="#0F766E">Attenuated Output A(t)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="650" y="362" width="196" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="748" y="378" text-anchor="middle">Input A sin(&omega;t) (Dashed)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: DYNAMIC STEP, RAMP &amp; SINE RESPONSES</text>
        <text x="220" y="74" text-anchor="middle" font-size="13" font-weight="700">Step (1st &amp; 2nd Order)</text>
        <line x1="60" y1="240" x2="390" y2="240" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="240" x2="60" y2="90" stroke="#0f172a" stroke-width="2"/>
        <polyline points="60,240 60,130 370,130" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/>
        <path d="M 60 240 Q 130 140 370 132" fill="none" stroke="#0F766E" stroke-width="2.4"/>
        <path d="M 60 240 Q 100 100 155 100 Q 210 145 270 130" fill="none" stroke="#d97706" stroke-width="2"/>
        <text x="220" y="264" text-anchor="middle" font-size="11">63.2% at t=&tau; | ~98% at 4&tau; | Overshoot</text>
        <text x="670" y="74" text-anchor="middle" font-size="13" font-weight="700">Ramp (Lag &tau; &amp; Dynamic Error)</text>
        <line x1="490" y1="240" x2="820" y2="240" stroke="#0f172a" stroke-width="2"/><line x1="490" y1="240" x2="490" y2="90" stroke="#0f172a" stroke-width="2"/>
        <line x1="490" y1="240" x2="770" y2="95" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,3"/>
        <path d="M 490 240 Q 560 232 800 112" fill="none" stroke="#0F766E" stroke-width="2.4"/>
        <text x="450" y="320" text-anchor="middle" font-size="13" font-weight="700">Sinusoidal Input &amp; Response (Phase Lag &amp; Attenuation)</text>
        <line x1="100" y1="420" x2="800" y2="420" stroke="#0f172a" stroke-width="1.6"/>
        <path d="M 100 420 Q 180 340 260 420 T 420 420 T 580 420 T 740 420" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5,3"/>
        <path d="M 140 420 Q 220 365 300 420 T 460 420 T 620 420 T 780 420" fill="none" stroke="#0F766E" stroke-width="2.4"/>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition & Five Dynamic Characteristics',
      icon: '&#9201;',
      html: `
        <div class="block-def">
          <strong>Dynamic Characteristics:</strong> Performance behaviour of a measuring instrument when the measurand varies rapidly with time. Sensors store energy in mass, thermal capacity, fluid volume, or electrical capacitance, so they cannot follow sudden changes instantaneously.
        </div>
        <ul>
          <li><strong>Speed of Response:</strong> Rapidity with which an instrument reacts to changes in the measured quantity.</li>
          <li><strong>Response Time (Settling Time):</strong> Time required for output to reach and remain within a stated tolerance band (commonly <strong>&plusmn;2%</strong> or <strong>&plusmn;5%</strong>) of the final value.</li>
          <li><strong>Measuring Lag:</strong> Delay in instrument response relative to input change—classified into <em>retardation type</em> (response starts immediately upon input change) and <em>time-delay type</em> (response starts only after a dead time).</li>
          <li><strong>Fidelity:</strong> Degree to which an instrument follows rapid input variations without dynamic error or distortion.</li>
          <li><strong>Dynamic Error:</strong> Difference between the true time-varying quantity and the indicated reading, excluding static errors.</li>
        </ul>
      `
    },
    {
      heading: '2. Test Inputs & First-Order / Second-Order Systems',
      icon: '&#129518;',
      html: `
        <p><strong>Standard Test Inputs:</strong> <strong>Step</strong> (instant jump), <strong>Ramp</strong> (<em>x = rt</em>), and <strong>Sinusoidal</strong> (<em>A sin &omega;t</em>).</p>
        <h4>First-Order System Model (e.g., Bare Thermocouple)</h4>
        <div class="me-eq">
          &tau; <span class="me-frac"><span class="me-num">dy</span><span class="me-den">dt</span></span> + y = Kx &nbsp;&nbsp;|&nbsp;&nbsp;
          Step response: y = K&middot;A(1 &minus; e<sup>&minus;t/&tau;</sup>)
        </div>
        <ul>
          <li><strong>Step Input:</strong> Output reaches <strong>63.2%</strong> of final change at <strong>t = &tau;</strong> (time constant) and ~<strong>98%</strong> at <strong>t = 4&tau;</strong>.</li>
          <li><strong>Ramp Input:</strong> After transients decay, the output follows at the same slope with a steady time lag equal to <strong>&tau;</strong>.</li>
          <li><strong>Sinusoidal Input:</strong> Amplitude ratio = <span class="me-frac"><span class="me-num">1</span><span class="me-den"><span class="me-sqrt"><span class="me-rad-sym">&radic;</span><span class="me-rad">(1 + &omega;&sup2;&tau;&sup2;)</span></span></span></span> and phase lag = &minus;tan<sup>&minus;1</sup>(&omega;&tau;).</li>
        </ul>
      `
    },
    {
      heading: '3. Second-Order Response, Damping & Improvement',
      icon: '&#128295;',
      html: `
        <h4>Second-Order System &amp; Damping Cases (e.g., Bourdon Gauge, Galvanometer)</h4>
        <ul>
          <li>Governed by natural frequency <strong>&omega;<sub>n</sub></strong> and damping ratio <strong>&zeta;</strong>:</li>
          <li><strong>Underdamped (&zeta; &lt; 1):</strong> Oscillates around final value before settling.</li>
          <li><strong>Critically Damped (&zeta; = 1):</strong> Fastest non-oscillatory response without overshoot.</li>
          <li><strong>Overdamped (&zeta; &gt; 1):</strong> Sluggish, slow approach with no oscillation.</li>
          <li><strong>Optimal Engineering Damping:</strong> <strong>&zeta; &asymp; 0.6 to 0.7</strong> gives rapid rise with minimal, acceptable overshoot.</li>
        </ul>
        <p><strong>How to Improve Dynamic Response:</strong> Reduce time constant &tau; using smaller sensing mass/thermal capacity, increase natural frequency &omega;<sub>n</sub>, and add dynamic compensating networks.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Characteristics:</strong> Speed of response, Response time (2%/5% band), Measuring lag (retardation vs dead time), Fidelity, Dynamic error.',
      '<strong>First-Order Example:</strong> Bare thermocouple (63.2% at t=&tau;, ~98% at 4&tau;).',
      '<strong>Second-Order Example:</strong> Bourdon gauge / galvanometer (optimal &zeta; &asymp; 0.6–0.7).'
    ],
    equations: 'τ(dy/dt)+y=Kx | Step: y=KA(1-e^(-t/τ)) | Sine AR=1/√(1+ω²τ²), φ=-tan⁻¹(ωτ)',
    bullets: [
      'ζ < 1 underdamped (oscillates), ζ = 1 critically damped, ζ > 1 overdamped (sluggish).',
      'Improve by reducing sensing mass (lower τ), raising ωn, or adding compensating networks.'
    ]
  },
  memory: {
    mnemonic: 'Fast, Faithful, less Lag | τ = 63.2%',
    expansion: [
      'Fast — Speed of response & short Response time',
      'Faithful — High Fidelity, minimum Dynamic error',
      'Less Lag — Minimal retardation / dead-time lag',
      '63.2% — Reached at t = τ (and ~98% at 4τ)'
    ],
    story: 'A heavy iron pan heats slowly (large τ, big lag); a tiny bare thermocouple needle heats rapidly (small τ, 63.2% in one τ) and mimics every step jump faithfully!',
    flow: 'First-Order: Step 63.2% at τ | Ramp lag = τ | Second-Order: Optimal ζ = 0.6–0.7',
    revise30s: [
      'Retardation lag starts at once; Time-delay waits after dead time.',
      'Physical origin: energy storage in mass, thermal capacity, volume, or capacitance.',
      'Optimal 2nd-order damping ratio ζ ≈ 0.6–0.7.'
    ]
  },
  flashcards: [
    { front: 'What percentage of step change does a first-order instrument reach at t = τ and t = 4τ?', back: '63.2% at t = τ and approximately 98% at t = 4τ.' },
    { front: 'Distinguish retardation lag from time-delay lag.', back: 'Retardation lag begins responding immediately on input change; time-delay lag remains zero until a dead time passes.' },
    { front: 'Give examples of 1st-order and 2nd-order instruments and optimal ζ.', back: '1st-order: bare thermocouple. 2nd-order: Bourdon gauge or galvanometer; optimal damping ratio ζ ≈ 0.6–0.7.' }
  ],
  quiz: [
    {
      q: 'In a first-order instrument subjected to a ramp input x = rt, the steady-state time lag equals:',
      options: ['0', 'τ', '2τ', '4τ'],
      answer: 1,
      explain: 'A first-order system tracks a ramp input at the same slope after transients decay, lagging by time constant τ.'
    },
    {
      q: 'Which damping ratio gives the best compromise between fast rise and small overshoot in a 2nd-order sensor?',
      options: ['ζ = 0', 'ζ = 0.6 to 0.7', 'ζ = 2.0', 'ζ = 5.0'],
      answer: 1,
      explain: 'Damping ratios around 0.6–0.7 yield rapid response with minimal overshoot.'
    }
  ],
  selfTest: [
    { q: 'Write the step and sinusoidal frequency response formulas for a first-order system.', a: 'Step: y = KA(1 - e^(-t/τ)); Amplitude ratio = 1/√(1 + ω²τ²); Phase = -tan⁻¹(ωτ).' },
    { q: 'Why do dynamic errors occur physically?', a: 'Sensors store energy in inertia/mass, thermal capacity, fluid volume, or capacitance and cannot react instantaneously.' },
    { q: 'Compare ζ < 1, ζ = 1, and ζ > 1.', a: 'Underdamped (ζ<1) oscillates; critically damped (ζ=1) is fastest without overshoot; overdamped (ζ>1) is sluggish.' }
  ],
  commonMistakes: [
    'Writing 63.2% at 4τ instead of 63.2% at τ and ~98% at 4τ.',
    'Confusing amplitude ratio denominator √(1 + ω²τ²) without the square root.',
    'Leaving out the ramp input response curve when sketching test inputs.'
  ]
});
