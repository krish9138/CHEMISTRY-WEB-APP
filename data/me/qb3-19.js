window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q19',
  unit: 'QB-3',
  code: 'QB3-Q19',
  marks: 7,
  title: 'Hand-Held Revolution Counter & Tachoscope',
  keywords: 'Revolution counter stopwatch tip worm wheel 100:1 N = counts 60/t 450 15 s 1800 rpm inner outer dial lock handle tachoscope timing error 2000 3000 rpm',
  diagrams: [
    {
      title: 'Hand-Held Revolution Counter Construction, 100:1 Worm Gear & Dials',
      caption: 'Fig. 3.19: Manual revolution counter pressed against rotating shaft centre showing rubber/steel tip, input spindle, worm & worm-wheel (100:1), inner/outer dials, index, lock button & handle',
      drawSteps: [
        'Draw the rotating Machine Shaft center hole on left engaged coaxially by the cone-shaped Rubber/Steel Tip of the hand counter.',
        'Draw the Input Spindle carrying a Worm engaging a large toothed Worm Wheel (100:1 ratio) driving Inner and Outer Graduated Dials under a fixed Index.',
        'Show the spring Engaging/Lock Button and ergonomic Insulated Handle housing the mechanism.',
        'Include the stopwatch timing equation N = counts×60/t, 450 rev in 15 s -> 1800 rpm numerical, precautions, and Tachoscope inset on right.',
        'Label all 9+ specified components cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb319-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb319-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">HAND-HELD REVOLUTION COUNTER &amp; TACHOSCOPE</text>

        <!-- Step 1: Rotating Machine Shaft & Rubber/Steel Centre Tip -->
        <g data-step="1">
          <!-- Machine Shaft on left -->
          <rect x="180" y="196" width="54" height="64" fill="url(#qb319-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Centre hole V-recess -->
          <polygon points="234,218 220,228 234,238" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <path d="M 192 274 Q 208 286 224 274" fill="none" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb319-arr)"/>

          <!-- Rubber / Steel Conical Tip engaged into shaft centre -->
          <polygon points="222,228 264,212 264,244" fill="#d97706" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 2: Spindle, Worm, Worm Wheel, Dials, Lock & Handle -->
        <g data-step="2">
          <!-- Counter Housing Body + Ergonomic Handle -->
          <rect x="292" y="138" width="234" height="176" rx="18" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="378" y="314" width="60" height="148" rx="14" fill="#475569" stroke="#0f172a" stroke-width="2.2"/>
          <text x="408" y="394" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" transform="rotate(-90 408 394)">HANDLE</text>

          <!-- Engaging / Zero Lock Push Button -->
          <rect x="444" y="114" width="38" height="24" rx="4" fill="#dc2626" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Input Spindle + Helical Worm Screw -->
          <rect x="264" y="220" width="134" height="16" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 326 216 L 336 240 L 346 216 L 356 240 L 366 216" fill="none" stroke="#b45309" stroke-width="3"/>

          <!-- Concentric Graduated Dials + Toothed Worm Wheel (100:1 Gear Ratio) -->
          <circle cx="432" cy="226" r="68" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="5,3"/>
          <circle cx="432" cy="226" r="56" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <circle cx="432" cy="226" r="32" fill="#f0fdfa" stroke="#0284C7" stroke-width="1.8"/>
          <!-- Fixed Index Pointer -->
          <polygon points="432,162 426,178 438,178" fill="#dc2626"/>
          <text x="432" y="206" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F766E">Outer (0–99)</text>
          <text x="432" y="232" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284C7">Inner</text>
          <text x="432" y="246" text-anchor="middle" font-size="9" font-weight="700">100:1</text>
        </g>

        <!-- Step 3: Formula, Worked Numerical & Tachoscope Panel (Right Half) -->
        <g data-step="3">
          <rect x="548" y="64" width="332" height="456" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="714" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Formula, Numerical &amp; Tachoscope</text>

          <text x="714" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">N (rpm) = counts &times; 60 / time (s)</text>
          <text x="714" y="144" text-anchor="middle" font-size="10.8" fill="#475569">100:1 gear = 1 inner turn per 100 shaft rev.</text>

          <rect x="568" y="164" width="292" height="84" rx="6" fill="#ffffff" stroke="#0F766E" stroke-width="1.5"/>
          <text x="714" y="186" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">Worked Numerical Example</text>
          <text x="714" y="208" text-anchor="middle" font-size="11">Measured: 450 revolutions in 15 seconds</text>
          <text x="714" y="232" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">N = 450 &times; 60 / 15 = 1800 rpm</text>

          <line x1="568" y1="266" x2="860" y2="266" stroke="#cbd5e1"/>
          <text x="568" y="290" font-size="11" font-weight="700" fill="#b45309">&bull; Refinement — Tachoscope:</text>
          <text x="576" y="308" font-size="10.4">Integrates counter + built-in precision timer</text>
          <text x="576" y="324" font-size="10.4">to start/stop together (zero timing error!).</text>

          <text x="568" y="354" font-size="11" font-weight="700" fill="#dc2626">&bull; Precautions:</text>
          <text x="576" y="372" font-size="10.4">1. Hold strictly coaxial with shaft centre.</text>
          <text x="576" y="388" font-size="10.4">2. Press firmly enough not to slip, yet lightly</text>
          <text x="588" y="402" font-size="10.4">enough not to brake small motors.</text>
          <text x="576" y="418" font-size="10.4">3. Synchronise watch &amp; average trials.</text>

          <text x="568" y="454" font-size="10.5" fill="#475569">&bull; Usual limit: below ~2000–3000 rpm</text>
          <text x="568" y="472" font-size="10.5" fill="#475569">&bull; Average speed only; needs shaft-end access</text>
          <text x="568" y="490" font-size="10.5" fill="#0F766E">&bull; Uses: Workshop checks (motors/spindles)</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="164" y1="84" x2="444" y2="122" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="88" text-anchor="middle" fill="#dc2626">Engage / Lock Button</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="138" x2="432" y2="170" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="142" text-anchor="middle">Fixed Index Mark</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="194" x2="196" y2="210" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="198" text-anchor="middle">Rotating Machine Shaft</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="252" x2="246" y2="232" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="240" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="256" text-anchor="middle" fill="#b45309">Rubber / Steel Tip</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="312" x2="346" y2="234" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="300" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="316" text-anchor="middle" fill="#b45309">Spindle &amp; Worm Screw</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="368" x2="386" y2="262" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="356" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="372" text-anchor="middle" fill="#0F766E">Worm Wheel (100:1)</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="424" x2="432" y2="248" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="412" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="428" text-anchor="middle" fill="#0284C7">Inner &amp; Outer Dials</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="482" x2="378" y2="412" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="470" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="486" text-anchor="middle">Ergonomic Handle</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: HAND REVOLUTION COUNTER &amp; TACHOSCOPE</text>
        <rect x="75" y="180" width="60" height="70" fill="none" stroke="#0f172a" stroke-width="2.2"/><text x="105" y="275" text-anchor="middle" font-weight="700">Shaft</text>
        <polygon points="135,215 180,195 180,235" fill="#d97706" stroke="#0f172a"/><text x="157" y="180" text-anchor="middle" font-size="11">Tip</text>
        <rect x="180" y="207" width="170" height="16" fill="#cbd5e1" stroke="#0f172a"/>
        <polyline points="235,205 245,225 255,205 265,225 275,205" fill="none" stroke="#b45309" stroke-width="3"/><text x="255" y="190" text-anchor="middle" font-size="11" font-weight="700">Worm</text>
        <rect x="210" y="120" width="260" height="190" rx="14" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="375" cy="215" r="66" fill="#f0fdfa" stroke="#0f172a" stroke-width="2"/><circle cx="375" cy="215" r="32" fill="#fff" stroke="#0284C7"/>
        <text x="375" y="220" text-anchor="middle" font-size="11" font-weight="700">100:1 Dials</text>
        <rect x="380" y="96" width="38" height="24" fill="#dc2626" stroke="#0f172a"/><text x="455" y="112" font-size="11" font-weight="700">Lock</text>
        <rect x="315" y="310" width="54" height="130" fill="#475569" stroke="#0f172a"/><text x="342" y="458" text-anchor="middle" font-weight="700">Handle</text>
        <text x="690" y="180" text-anchor="middle" font-size="14" font-weight="700">N = counts &times; 60 / t(s)</text>
        <text x="690" y="220" text-anchor="middle" font-size="13">Ex: 450 rev in 15 s &rArr; 1800 rpm</text>
        <text x="690" y="260" text-anchor="middle" font-size="12">Limit: &lt; 2000–3000 rpm (Avg only)</text>
        <text x="690" y="295" text-anchor="middle" font-size="12" font-weight="700">Tachoscope = Counter + Built-in Timer</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Gear Ratio (100:1)',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Mechanically counts the total revolutions completed by a rotating shaft through precision worm gearing over a timed stopwatch duration to compute average angular speed (<em>speed = total revolutions / time</em>).
        </div>
        <ul>
          <li><strong>Construction:</strong> Conical <strong>rubber or hardened steel tip</strong> matched to a shaft centre hole, rotating input <strong>spindle</strong> carrying a helical <strong>worm</strong> driving a spur <strong>worm wheel (100:1 reduction)</strong>, graduated <strong>inner and outer dials</strong> against a fixed index mark, a clutch <strong>engaging/lock button</strong>, and an ergonomic handle.</li>
          <li><strong>Working &amp; Gear Ratio:</strong> Press the tip coaxially into the shaft center hole, start a stopwatch while pressing the engage button simultaneously, hold for interval <em>t</em>, disengage/lock, and read counts. With a <strong>100:1 gear ratio</strong>, the outer wheel advances 1 division per spindle turn while the inner dial records 1 turn per 100 shaft revolutions.</li>
        </ul>
        <div class="me-eq">
          Average Shaft Speed: &nbsp; <strong>N (rpm) = <span class="me-frac"><span class="me-num">counts &times; 60</span><span class="me-den">time (s)</span></span></strong><br>
          <strong>Worked Example:</strong> 450 revolutions counted in 15 s:<br>
          <strong>N = <span class="me-frac"><span class="me-num">450 &times; 60</span><span class="me-den">15</span></span> = 1800 rpm</strong>
        </div>
      `
    },
    {
      heading: '2. Precautions & Tachoscope Refinement',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Operational Precautions:</strong> Always hold the spindle strictly <strong>coaxial</strong> with the shaft centerline, apply just enough axial pressure to avoid tip slip without braking low-power motors, start/stop counter and timer simultaneously, and average several repeat trials.</li>
          <li><strong>Tachoscope Refinement:</strong> A <strong>tachoscope</strong> integrates a mechanical revolution counter and an automatic precision chronometer timer inside a single housing—pushing one trigger starts and stops counting and timing at once, eliminating human reaction timing error.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Very inexpensive, pocket-portable, ruggedly simple, and needs no battery or external electrical supply.</div>
        <div class="block-lim"><strong>Limitations:</strong> Yields <em>average speed</em> over the interval rather than instantaneous speed, suffers tip-slip and human stopwatch timing error, mechanically loads small light-duty shafts, operates safely only up to ~<strong>2000–3000 rpm</strong>, and requires physical access to an open shaft end.</div>
        <p><strong>Applications:</strong> Quick workshop spot-checks on electric drive motors and lathe/milling machine spindles.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Working:</strong> Rubber/steel tip in shaft centre -> worm & 100:1 worm wheel -> inner/outer dials + stopwatch.',
      '<strong>Precautions:</strong> Hold coaxial, press without slip or braking, start/stop together, average trials.',
      '<strong>Tachoscope:</strong> Built-in timer + counter synchronised in one body eliminates stopwatch error.'
    ],
    equations: 'N (rpm) = counts × 60 / t(s) | 100:1 gear = 1 dial turn per 100 rev | Ex: 450×60/15 = 1800 rpm',
    bullets: [
      'Average speed only; usable <2000–3000 rpm; requires open shaft end.',
      'Cheap, portable, no power; workshop checks of motors and spindles.'
    ]
  },
  memory: {
    mnemonic: 'Count and time.',
    expansion: [
      'Count shaft turns via conical tip + worm + 100:1 worm wheel dials',
      'Time carefully with a stopwatch (or built-in timer in a tachoscope)',
      'Calculate N = counts × 60 / t(s) — e.g. 450 × 60 / 15 = 1800 rpm'
    ],
    story: 'Press a stopwatch with a tally clicker at an exposed lathe spindle: 450 turns in 15 seconds (quarter minute) simply multiplies by 4 to read 1800 rpm!',
    flow: 'Coaxial Tip -> Worm & 100:1 Wheel -> Inner/Outer Dials -> N = counts×60/t',
    revise30s: [
      'Limit ~2000–3000 rpm; gives average speed only.',
      'Tachoscope removes manual stopwatch start/stop lag.',
      'Precautions: coaxial alignment, firm pressure without braking small shafts.'
    ]
  },
  flashcards: [
    { front: 'Compute rpm when a revolution counter records 450 turns in 15 s, and explain 100:1 gearing.', back: 'N = 450 × 60 / 15 = 1800 rpm. A 100:1 worm wheel makes one inner dial revolution per 100 input shaft turns.' },
    { front: 'What is a Tachoscope and what error does it eliminate?', back: 'A tachoscope combines a revolution counter and stopwatch timer into one synchronised unit so engagement and timing occur together, eliminating manual timing error.' },
    { front: 'State speed limit, four precautions, and four limitations of hand revolution counters.', back: 'Limit: <2000–3000 rpm. Precautions: coaxial, no slip/braking, synchronise timing, average readings. Limits: average speed only, slip/timing error, loads small shafts, needs open shaft end.' }
  ],
  quiz: [
    {
      q: 'A revolution counter coupled coaxially to a motor spindle registers 450 revolutions in 15 seconds. What is the average motor speed?',
      options: ['450 rpm', '900 rpm', '1800 rpm', '3000 rpm'],
      answer: 2,
      explain: 'N = counts × 60 / time(s) = 450 × 60 / 15 = 1800 rpm.'
    },
    {
      q: 'How does a Tachoscope improve accuracy over a basic revolution counter?',
      options: ['Uses gamma rays', 'Combines the counter and chronometer timer in one housing so both start/stop together', 'Measures speed above 40,000 rpm', 'Removes all mechanical contact'],
      answer: 1,
      explain: 'Coupling the counter and built-in timer removes manual stopwatch reaction error.'
    }
  ],
  selfTest: [
    { q: 'Explain principle, construction, 100:1 gearing, N = counts×60/t, and the 1800 rpm numerical.', a: 'Counts revs via tip, spindle, worm, 100:1 worm wheel, inner/outer dials, index, lock, handle. N = counts×60/t(s). 450 rev in 15 s gives 1800 rpm.' },
    { q: 'State precautions and how a tachoscope improves timing accuracy.', a: 'Coaxial hold, firm without braking, synced watch, average trials. Tachoscope integrates counter and timer together to eliminate timing lag.' },
    { q: 'Give advantages, limitations (<2000–3000 rpm), and applications of revolution counters.', a: 'Merits: cheap, portable, simple, no power. Limits: average speed only, slip/timing error, loads shafts, <2000–3000 rpm, open end needed. Uses: workshop motor/spindle checks.' }
  ],
  commonMistakes: [
    'Calling a revolution counter a continuous instantaneous speed indicator.',
    'Forgetting the ×60 factor when time is given in seconds: N = counts × 60 / t(s).',
    'Omitting worm, worm wheel (100:1), or tachoscope refinement.'
  ]
});
