window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q20',
  unit: 'QB-3',
  code: 'QB3-Q20',
  marks: 8,
  title: 'Drag-Cup (Eddy Current) Tachometer (Lenz\'s Law)',
  keywords: 'Drag cup eddy current tachometer Lenz law magnet aluminium cup steel cup yoke air gap hairspring linear Td = k1 omega Ts = k2 theta magnetic shunt vehicle speedometer',
  diagrams: [
    {
      title: 'Drag-Cup (Eddy Current) Tachometer Cutaway & Temperature Shunt',
      caption: 'Fig. 3.20: Rotating N-S permanent magnet spinning inside thin Aluminium drag cup & Steel iron yoke across uniform air gap, twisting pointer spindle against hairspring on a linear scale',
      drawSteps: [
        'Draw the Input Drive Shaft rotating a two-pole N–S Permanent Magnet inside a tiny radial Air Gap.',
        'Wrap the stationary/pivoted thin Aluminium Drag Cup around the rotating magnet, surrounded externally by a fixed Steel Cup (iron return yoke).',
        'Mount the Al cup onto a jewel-bearing Pointer Spindle coiled by a restoring Spiral Hairspring driving a needle over a UNIFORM rpm Dial.',
        'Include the Eddy Current Lenz\'s law explanation, linear balance equations (θ = k1ω/k2), and Magnetic Shunt temp compensation note, plus 10+ crisp labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb320-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb320-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">DRAG-CUP (EDDY CURRENT) TACHOMETER</text>

        <!-- Step 1: Axial Cross-Section Assembly (Center x=190..600) -->
        <g data-step="1">
          <!-- Fixed Outer Steel Cup (Iron Yoke) -->
          <path d="M 326 146 L 462 146 L 462 414 L 326 414 L 326 392 L 438 392 L 438 168 L 326 168 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2"/>

          <!-- Tiny Uniform Air Gap + Thin Conducting Aluminium Drag Cup -->
          <path d="M 314 182 L 420 182 L 420 378 L 314 378" fill="none" stroke="#d97706" stroke-width="8"/>
          <path d="M 314 182 L 420 182 L 420 378 L 314 378" fill="none" stroke="#0f172a" stroke-width="1.6"/>

          <!-- Input Drive Shaft + Bearings on Left -->
          <rect x="200" y="266" width="118" height="28" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="228" y="252" width="16" height="56" fill="url(#qb320-hatch)" stroke="#0f172a"/>
          <path d="M 206 312 Q 214 328 222 312" fill="none" stroke="#0F766E" stroke-width="2" marker-end="url(#qb320-arr)"/>

          <!-- Rotating Permanent Magnet N-S Poles inside Cup -->
          <rect x="318" y="206" width="78" height="74" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="357" y="248" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">N</text>
          <rect x="318" y="280" width="78" height="74" rx="4" fill="#dbeafe" stroke="#0284C7" stroke-width="2"/>
          <text x="357" y="324" text-anchor="middle" font-size="16" font-weight="800" fill="#0284C7">S</text>

          <!-- Eddy Current Loops drawn on Al Cup -->
          <ellipse cx="420" cy="240" rx="10" ry="22" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
          <ellipse cx="420" cy="320" rx="10" ry="22" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
        </g>

        <!-- Step 2: Pointer Spindle, Jewel Bearings, Spiral Hairspring & Uniform Dial -->
        <g data-step="2">
          <!-- Output Pointer Spindle on Right -->
          <rect x="420" y="272" width="114" height="16" fill="#0F766E" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Jewel Bearings supporting Pointer Spindle -->
          <rect x="470" y="256" width="14" height="48" fill="url(#qb320-hatch)" stroke="#0f172a"/>

          <!-- Restoring Spiral Hairspring -->
          <path d="M 498 280 C 498 264 516 264 516 280 C 516 300 490 300 490 278 C 490 254 524 254 524 280" fill="none" stroke="#b45309" stroke-width="2.4"/>

          <!-- Uniform Linear Dial & Needle -->
          <circle cx="534" cy="280" r="76" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <circle cx="534" cy="280" r="64" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.5"/>
          <line x1="478" y1="280" x2="492" y2="280" stroke="#0f172a" stroke-width="2"/>
          <line x1="534" y1="220" x2="534" y2="234" stroke="#0f172a" stroke-width="2"/>
          <line x1="590" y1="280" x2="576" y2="280" stroke="#0f172a" stroke-width="2"/>
          <text x="498" y="284" font-size="9.5" font-weight="700">0</text>
          <text x="534" y="246" text-anchor="middle" font-size="9.5" font-weight="700">1500</text>
          <text x="572" y="284" text-anchor="end" font-size="9.5" font-weight="700">3000</text>
          <polygon points="530,284 538,284 568,236" fill="#dc2626"/>
          <circle cx="534" cy="280" r="5" fill="#0f172a"/>
          <text x="534" y="330" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">Linear Dial</text>
        </g>

        <!-- Step 3: Theory, Balance Equations & Magnetic Shunt Panel (Right Side) -->
        <g data-step="3">
          <rect x="628" y="64" width="252" height="456" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="754" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Lenz's Law &amp; Torque Balance</text>
          <text x="754" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Drag Torque: &nbsp; Td = k1 &middot; &omega;</text>
          <text x="754" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Spring Torque: &nbsp; Ts = k2 &middot; &theta;</text>
          <text x="754" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">At Balance: &nbsp; &theta; = (k1/k2) &middot; &omega;</text>
          <text x="754" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">&rarr; Strictly Uniform Linear Scale!</text>

          <line x1="646" y1="210" x2="862" y2="210" stroke="#cbd5e1"/>
          <text x="642" y="234" font-size="10.8" font-weight="700" fill="#dc2626">&bull; How Eddy Currents Drag Cup:</text>
          <text x="648" y="252" font-size="10">Spinning flux cuts Al cup, inducing</text>
          <text x="648" y="268" font-size="10">circulating currents whose magnetic</text>
          <text x="648" y="284" font-size="10">field opposes relative slip (Lenz),</text>
          <text x="648" y="300" font-size="10">pulling cup after magnet.</text>

          <text x="642" y="330" font-size="10.8" font-weight="700" fill="#b45309">&bull; Temp Compensation &amp; Range:</text>
          <text x="648" y="348" font-size="10">Temp raises Al R &rarr; drops Td unless</text>
          <text x="648" y="364" font-size="10">compensated by <strong>magnetic shunt</strong>.</text>
          <text x="648" y="382" font-size="10">Damping stops flutter; range set by</text>
          <text x="648" y="398" font-size="10">magnet strength, gap &amp; spring k2.</text>

          <rect x="644" y="422" width="220" height="82" rx="6" fill="#ffffff" stroke="#0F766E"/>
          <text x="754" y="444" text-anchor="middle" font-size="10.8" font-weight="700" fill="#115E59">Summary &amp; Applications</text>
          <text x="754" y="464" text-anchor="middle" font-size="10">Merits: Simple, linear, no power, direction</text>
          <text x="754" y="482" text-anchor="middle" font-size="10">Uses: Vehicle speedometers, aircraft/engines</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="84" x2="364" y2="146" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="88" text-anchor="middle">Steel Cup (Iron Yoke)</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="138" x2="368" y2="182" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="142" text-anchor="middle" fill="#b45309">Thin Aluminium Cup</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="194" x2="334" y2="196" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="198" text-anchor="middle" fill="#dc2626">Radial Air Gap</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="252" x2="318" y2="244" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="240" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="256" text-anchor="middle" fill="#0284C7">Magnet N &amp; S Poles</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="312" x2="220" y2="280" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="300" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="316" text-anchor="middle" fill="#0F766E">Input Shaft &amp; Bearings</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="368" x2="430" y2="284" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="356" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="372" text-anchor="middle" fill="#0F766E">Spindle &amp; Jewel Bearings</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="424" x2="508" y2="296" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="412" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="428" text-anchor="middle" fill="#b45309">Spiral Hairspring (k2)</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="482" x2="522" y2="334" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="470" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="486" text-anchor="middle" fill="#dc2626">Pointer &amp; Linear Dial</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: DRAG-CUP (EDDY CURRENT) TACHOMETER</text>
        <path d="M 240 120 L 420 120 L 420 380 L 240 380" fill="none" stroke="#475569" stroke-width="8"/><text x="330" y="108" text-anchor="middle" font-weight="700">Steel Cup (Iron Yoke)</text>
        <path d="M 240 155 L 385 155 L 385 345 L 240 345" fill="none" stroke="#d97706" stroke-width="6"/><text x="315" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Aluminium Drag Cup</text>
        <rect x="110" y="238" width="150" height="24" fill="#cbd5e1" stroke="#0f172a"/><text x="155" y="226" text-anchor="middle" font-weight="700">Input Shaft</text>
        <rect x="260" y="185" width="75" height="65" fill="#fee2e2" stroke="#dc2626"/><text x="297" y="224" text-anchor="middle" font-weight="700">N</text>
        <rect x="260" y="250" width="75" height="65" fill="#dbeafe" stroke="#0284C7"/><text x="297" y="288" text-anchor="middle" font-weight="700">S</text>
        <line x1="385" y1="250" x2="550" y2="250" stroke="#0F766E" stroke-width="4"/><text x="455" y="238" font-weight="700">Spindle + Spiral Spring</text>
        <circle cx="620" cy="250" r="76" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="620" y1="250" x2="668" y2="205" stroke="#dc2626" stroke-width="3"/>
        <text x="620" y="346" text-anchor="middle" font-weight="700">Uniform Linear Dial</text>
        <text x="450" y="450" text-anchor="middle" font-size="14" font-weight="700">Td = k1&middot;&omega; = Ts = k2&middot;&theta; &rArr; &theta; = (k1/k2)&middot;&omega; (Linear) | Magnetic Shunt Temp Comp.</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle (Lenz\'s Law) & Construction',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Eddy Current Drag):</strong> A rotating permanent magnet induces circulating eddy currents inside a stationary thin aluminium cup; by <strong>Lenz's law</strong>, the induced magnetic field opposes relative motion and drags the cup around with the spinning magnet against a restoring hairspring.
        </div>
        <ul>
          <li><strong>Construction:</strong> Input drive shaft spinning a strong N–S <strong>permanent magnet</strong> inside a uniform radial <strong>air gap</strong>, enveloped by a light conducting <strong>aluminium drag cup</strong> (mounted on a jewel-bearing spindle with a coiled spiral <strong>hairspring</strong> and pointer over a calibrated dial) surrounded externally by a fixed <strong>steel cup (iron yoke)</strong> that completes the closed magnetic flux return path.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Linear Scale Balance & Temperature Shunt',
      icon: '&#129518;',
      html: `
        <ol>
          <li><strong>Eddy Current Drag:</strong> Spinning magnetic flux sweeps through the Al cup wall, generating closed eddy EMFs and circulating currents whose magnetic reaction resists flux slip—so the cup tries to chase the rotating magnet until held steady by the hairspring.</li>
          <li><strong>Linear Equilibrium:</strong> Drag torque scales linearly with angular velocity while hairspring restoring torque grows linearly with deflection angle &theta;.</li>
        </ol>
        <div class="me-eq">
          Drag Torque: &nbsp; <strong>T<sub>d</sub> = k<sub>1</sub> &middot; &omega;</strong> &nbsp;&nbsp;|&nbsp;&nbsp; Spring Torque: &nbsp; <strong>T<sub>s</sub> = k<sub>2</sub> &middot; &theta;</strong><br>
          Equilibrium: &nbsp; <strong>&theta; = <span class="me-frac"><span class="me-num">k<sub>1</sub></span><span class="me-den">k<sub>2</sub></span></span> &middot; &omega;</strong> &nbsp;&nbsp;(strictly <strong>uniform linear scale</strong>)
        </div>
        <ul>
          <li><strong>Damping, Range &amp; Compensation:</strong> Cup inertia and hairspring stiffness are tuned for smooth damping without pointer flutter. Range is engineered via magnet flux strength, air-gap width, and spring constant <em>k<sub>2</sub></em>. Temperature changes alter aluminium conductivity/resistance—countered automatically using a thermally sensitive <strong>magnetic shunt</strong> alloy across the magnet poles.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Simple construction, strictly linear scale, requires no battery or external electrical supply, and clearly indicates <strong>direction of rotation</strong> (reversal flips pointer the opposite way).</div>
        <div class="block-lim"><strong>Limitations:</strong> Cup resistance drifts with temperature unless fitted with a magnetic shunt, susceptible to stray external magnetic fields, and needs flexible cable or direct mechanical coupling to the rotating shaft.</div>
        <p><strong>Applications:</strong> Analog automotive/motorcycle <strong>vehicle speedometers</strong>, classic aircraft propeller tachometers, and marine engine panels.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Magnet + Al Cup + Steel Yoke:</strong> Rotating N-S magnet induces eddy currents in Al cup -> Lenz\'s law drags cup against hairspring.',
      '<strong>Linear Equilibrium:</strong> θ = (k1/k2)·ω yields a uniform linear scale and shows CW/CCW direction.',
      '<strong>Magnetic Shunt:</strong> Compensates temperature changes in aluminium cup resistance; air gap/magnet/spring set range.'
    ],
    equations: 'Td = k1·ω | Ts = k2·θ | At balance: θ = (k1/k2)·ω (Linear)',
    bullets: [
      'Simple, linear, no power supply, indicates direction.',
      'Needs shaft coupling, magnetic shunt temp comp; uses: vehicle speedometers, aircraft/engines.'
    ]
  },
  memory: {
    mnemonic: 'Magnet spins, cup follows, spring holds.',
    expansion: [
      'Magnet (N-S) spins inside air gap bounded by fixed Steel Yoke',
      'Al Cup tries to follow Magnet via Lenz\'s law eddy current drag (Td = k1·ω)',
      'Spiral hairspring holds cup at equilibrium θ = (k1/k2)·ω on a uniform linear scale'
    ],
    story: 'Spin a fridge magnet right below a suspended copper coin on a thread—without touching, induced eddy currents push the coin along until the twisted thread holds it steady!',
    flow: 'Shaft Spins N-S Magnet -> Eddy Currents in Al Cup -> Lenz Drag Td = k1ω -> Spring Holds Linear θ',
    revise30s: [
      'Magnetic shunt compensates aluminium resistance temperature drift.',
      'Uniform linear scale AND reverses needle if shaft spins backward.',
      'Applications: vehicle speedometers, aircraft & engine speed indicators.'
    ]
  },
  flashcards: [
    { front: 'Derive the linear deflection relation θ = (k1/k2)·ω for a drag-cup tachometer.', back: 'Eddy-current drag torque Td = k1·ω equals spiral hairspring restoring torque Ts = k2·θ at balance, giving θ = (k1/k2)·ω—a uniform linear scale.' },
    { front: 'What is the role of the outer Steel Cup, Air Gap, and Magnetic Shunt?', back: 'The steel cup acts as a stationary iron return yoke completing the magnetic circuit across the small air gap; a magnetic shunt bypasses extra flux when cool to offset Al resistance temp drift.' },
    { front: 'How are range and flutter damping controlled in a drag-cup speedometer?', back: 'Range is set by magnet strength, air gap, and spring stiffness k2; cup inertia + spring damping avoid needle flutter.' }
  ],
  quiz: [
    {
      q: 'Why does a Drag-Cup (Eddy Current) Tachometer feature a strictly uniform linear dial scale unlike a centrifugal flyball dial?',
      options: ['Eddy drag torque Td = k1·ω and hairspring torque Ts = k2·θ are both linear in ω and θ', 'Force scales with ω²', 'Liquid viscosity balances pressure', 'It only detects on/off pulses'],
      answer: 0,
      explain: 'Balancing k1·ω = k2·θ yields θ proportional to ω to the first power.'
    },
    {
      q: 'Why is a thermally sensitive Magnetic Shunt built into vehicle drag-cup speedometers?',
      options: ['To power the headlights', 'To compensate changes in aluminium cup resistance with ambient temperature', 'To grease the steel bearings', 'To generate digital pulses'],
      answer: 1,
      explain: 'Warm aluminium has higher resistance (lower eddy current); the shunt adjusts magnetic gap flux to keep Td constant across temperature.'
    }
  ],
  selfTest: [
    { q: 'Explain drag-cup construction, Lenz\'s law eddy-current drag, and derive θ = (k1/k2)·ω.', a: 'Input magnet spins inside Al cup + fixed steel iron yoke; eddy currents resist slip (Lenz) with Td=k1ω against spring Ts=k2θ, giving linear θ=(k1/k2)ω.' },
    { q: 'Explain magnetic shunt temperature compensation, damping, and range control factors.', a: 'Magnetic shunt offsets Al resistance changes with T; damping/cup inertia prevent flutter; range is set by magnet strength, air gap, and spring stiffness.' },
    { q: 'State advantages, limitations, and main applications of drag-cup tachometers.', a: 'Merits: simple, linear, no power, direction indicated. Limits: needs shaft coupling, stray fields, temp shunt required. Uses: vehicle speedometers, aircraft/engine speed.' }
  ],
  commonMistakes: [
    'Omitting the outer stationary steel iron yoke ring around the aluminium drag cup.',
    'Confusing eddy-current linear θ ∝ ω with flyball ω² non-linearity.',
    'Forgetting magnetic shunt compensation for cup resistance temperature drift.'
  ]
});
