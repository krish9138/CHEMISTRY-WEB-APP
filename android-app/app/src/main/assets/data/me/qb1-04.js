window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q4',
  unit: 'QB-1',
  code: 'QB1-Q4',
  marks: 7,
  title: 'Methods to Minimise Interfering and Modifying Inputs',
  keywords: 'inherent insensitivity high-gain negative feedback KA KF calculated correction signal filtering opposing inputs dummy gauge shielding earthing twisted leads',
  diagrams: [
    {
      title: 'Open-Loop System vs. High-Gain Negative Feedback System',
      caption: 'Fig. 1.4: Comparison showing how high-gain negative feedback reduces sensitivity to forward-path gain drift and intermediate disturbances',
      drawSteps: [
        'Draw the top Open-Loop path: Input x -> Forward Amplifier KA -> Summing Disturbance -> Output y.',
        'Draw the bottom Closed-Loop path: Input x -> Summing Junction (+ / -) -> Error e -> Forward Gain KA -> Output y.',
        'Add the stable Feedback Element KF returning output y to the negative summing port.',
        'Insert equation callouts below both systems and highlight the worked gain calculation.',
        'Add all 9+ non-overlapping labels cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb104-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <marker id="qb104-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">OPEN-LOOP vs. HIGH-GAIN NEGATIVE FEEDBACK COMPENSATION</text>

        <!-- Panel 1: Open Loop -->
        <text x="450" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">(A) Open-Loop System (Vulnerable to KA Drift &amp; Noise)</text>
        <g data-step="1">
          <rect x="65" y="102" width="110" height="44" rx="8" fill="#fef2f2" stroke="#0f172a" stroke-width="2"/>
          <text x="120" y="128" text-anchor="middle" font-size="12" font-weight="700">Input x</text>
          <line x1="175" y1="124" x2="296" y2="124" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>

          <rect x="298" y="96" width="150" height="56" rx="8" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <text x="373" y="120" text-anchor="middle" font-size="12.5" font-weight="700">Forward Path KA</text>
          <text x="373" y="138" text-anchor="middle" font-size="10.5" fill="#475569">(Varies with iM)</text>
          <line x1="448" y1="124" x2="540" y2="124" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>

          <circle cx="556" cy="124" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <text x="556" y="129" text-anchor="middle" font-size="14" font-weight="700">+</text>
          <line x1="556" y1="76" x2="556" y2="108" stroke="#dc2626" stroke-width="2" marker-end="url(#qb104-err)"/>
          <line x1="570" y1="124" x2="682" y2="124" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>

          <rect x="684" y="102" width="150" height="44" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="759" y="128" text-anchor="middle" font-size="12" font-weight="700">Output y = KA·x + d</text>
        </g>

        <rect x="190" y="176" width="520" height="32" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
        <text x="450" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">10% drop in KA directly causes a 10% output error!</text>

        <line x1="30" y1="226" x2="870" y2="226" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Panel 2: Closed Loop -->
        <text x="450" y="256" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(B) Closed-Loop High-Gain Negative Feedback</text>
        <g data-step="2">
          <rect x="46" y="308" width="104" height="44" rx="8" fill="#ccfbf1" stroke="#0f172a" stroke-width="2"/>
          <text x="98" y="334" text-anchor="middle" font-size="12" font-weight="700">Input x</text>
          <line x1="150" y1="330" x2="212" y2="330" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>

          <!-- Summing Junction -->
          <circle cx="230" cy="330" r="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="220" y="334" text-anchor="middle" font-size="12" font-weight="700">+</text>
          <text x="230" y="343" text-anchor="middle" font-size="14" font-weight="700">&minus;</text>

          <line x1="246" y1="330" x2="342" y2="330" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>
          <rect x="344" y="302" width="144" height="56" rx="8" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <text x="416" y="326" text-anchor="middle" font-size="12.5" font-weight="700">High Gain KA</text>
          <text x="416" y="344" text-anchor="middle" font-size="10.5" fill="#475569">(KA &gt;&gt; 1)</text>

          <line x1="488" y1="330" x2="554" y2="330" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>
          <circle cx="570" cy="330" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <text x="570" y="335" text-anchor="middle" font-size="13" font-weight="700">+</text>
          <line x1="570" y1="280" x2="570" y2="314" stroke="#dc2626" stroke-width="2" marker-end="url(#qb104-err)"/>

          <line x1="584" y1="330" x2="704" y2="330" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb104-arr)"/>
          <rect x="706" y="308" width="140" height="44" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="2.2"/>
          <text x="776" y="334" text-anchor="middle" font-size="12" font-weight="700">Output y &asymp; x / KF</text>
        </g>

        <g data-step="3">
          <!-- Feedback Loop -->
          <polyline points="642,330 642,424 492,424" fill="none" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>
          <circle cx="642" cy="330" r="4" fill="#0F766E"/>
          <rect x="344" y="396" width="146" height="56" rx="8" fill="#ccfbf1" stroke="#0F766E" stroke-width="2.2"/>
          <text x="417" y="420" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Feedback KF</text>
          <text x="417" y="438" text-anchor="middle" font-size="10.5" fill="#115E59">(Stable Reference)</text>
          <polyline points="344,424 230,424 230,348" fill="none" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb104-arr)"/>
        </g>

        <g data-step="4">
          <rect x="130" y="482" width="640" height="48" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.6"/>
          <text x="450" y="502" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">y = KA·x / (1 + KA·KF) &asymp; x / KF &nbsp;|&nbsp; Worked Check: KF=0.1, KA=1000 &rarr; 9.90; KA=900 &rarr; 9.89 (~0.1% shift)</text>
          <text x="450" y="520" text-anchor="middle" font-size="11" fill="#475569">Selection Priority: Remove Source &rarr; Inherent Insensitivity &rarr; Feedback / Opposing / Filtering / Calculated Correction</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="564" y="64" width="128" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="628" y="79" text-anchor="middle" fill="#dc2626">Disturbance d</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="158" y="280" width="106" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="211" y="296" text-anchor="middle">Comparator (+ / &minus;)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="248" y="302" width="90" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="293" y="317" text-anchor="middle">Error e = x &minus; KFy</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="580" y="266" width="118" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="639" y="281" text-anchor="middle" fill="#dc2626">Noise / Drift In</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="652" y="370" width="110" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="707" y="386" text-anchor="middle" fill="#0F766E">Tap Output y</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="212" y="446" width="120" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="272" y="462" text-anchor="middle">Feedback KF·y</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="498" y="362" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="566" y="378" text-anchor="middle">Noise Attenuated</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="184" y="74" width="108" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="238" y="89" text-anchor="middle">Direct Gain Only</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="36" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: OPEN-LOOP vs. CLOSED-LOOP FEEDBACK</text>
        <text x="450" y="82" text-anchor="middle" font-size="14" font-weight="700">1. Open Loop: x ---&gt; [ KA ] ---(+)---&gt; y = KA·x</text>
        <text x="450" y="114" text-anchor="middle" font-size="12" fill="#dc2626">(Sensitive to KA drift and disturbances)</text>
        <line x1="60" y1="160" x2="840" y2="160" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="450" y="205" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">2. Closed Loop Negative Feedback</text>
        <text x="150" y="280" font-size="13" font-weight="700">x --&gt; (+,-) --&gt; e --&gt; [ KA ] --&gt; y</text>
        <rect x="200" y="255" width="380" height="125" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        <text x="390" y="360" text-anchor="middle" font-size="13" font-weight="700">&lt;--- [ Feedback KF (stable) ] &lt;---</text>
        <text x="450" y="435" text-anchor="middle" font-size="14" font-weight="700">y = KA·x / (1 + KA·KF) &asymp; x / KF</text>
        <text x="450" y="470" text-anchor="middle" font-size="12">Example: KF=0.1, KA 1000-&gt;900 changes y/x from 9.90 to 9.89 (~0.1%)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Five Primary Minimisation Methods',
      icon: '&#128736;',
      html: `
        <ol>
          <li><strong>Inherent Insensitivity:</strong> Design materials and geometry so F<sub>I</sub> or modifying sensitivity approaches zero—for example, winding strain gauges from alloys having a negligible temperature coefficient of resistance.</li>
          <li><strong>High-Gain Negative Feedback:</strong> Feed back a stable fraction K<sub>F</sub> of the output to oppose the input:
            <div class="me-eq">
              y = <span class="me-frac"><span class="me-num">K<sub>A</sub>&middot;x</span><span class="me-den">1 + K<sub>A</sub>K<sub>F</sub></span></span> &asymp; <span class="me-frac"><span class="me-num">x</span><span class="me-den">K<sub>F</sub></span></span> &nbsp; (when K<sub>A</sub>K<sub>F</sub> &gg; 1)
            </div>
            Changes in forward-path gain K<sub>A</sub> hardly alter output, provided the feedback element K<sub>F</sub> remains stable. <em>Risk:</em> high loop gain can cause oscillation/instability. Examples: self-balancing potentiometer, force-balance transducer.
          </li>
          <li><strong>Calculated Output Correction:</strong> Measure the disturbing variable directly and remove its contribution mathematically (e.g., microprocessor temperature compensation).</li>
          <li><strong>Signal Filtering:</strong> Attenuate unwanted disturbance frequencies at the input, intermediate stage, or output using mechanical anti-vibration mounts, electrical filters, or thermal shields.</li>
          <li><strong>Opposing Inputs:</strong> Introduce an intentionally equal and opposite effect that cancels the disturbance—for example, a dummy strain gauge in an adjacent Wheatstone bridge arm, or a negative-temperature-coefficient resistor in series with a copper-coil millivoltmeter.</li>
        </ol>
        <p><strong>Additional Hardware Practices:</strong> Electrostatic/magnetic shielding, proper single-point earthing, twisted signal leads, and a temperature/humidity-controlled environment.</p>
      `
    },
    {
      heading: '2. Worked Feedback Proof, Trade-Offs & Selection Order',
      icon: '&#129518;',
      html: `
        <div class="block-def">
          <strong>Worked Feedback Calculation:</strong> Let K<sub>F</sub> = 0.1 and forward gain K<sub>A</sub> = 1000. Closed-loop gain is:<br>
          <strong>y/x = 1000 / (1 + 1000 &times; 0.1) = 1000 / 101 = 9.90</strong>.<br>
          If modifying inputs cause forward gain K<sub>A</sub> to drop by <strong>10%</strong> to 900:<br>
          <strong>y/x = 900 / (1 + 900 &times; 0.1) = 900 / 91 = 9.89</strong> — a net output variation of only about <strong>0.1%</strong>!
        </div>
      `
    },
    {
      heading: '3. Trade-Offs & Selection Priority',
      icon: '&#128161;',
      html: `
        <div class="block-lim">
          <strong>Price Paid for Feedback:</strong> Overall closed-loop gain/sensitivity falls significantly (from 1000 down to ~10), extra hardware/feedback components are required, and loop stability must be carefully engineered.
        </div>
        <p><strong>Engineering Order for Choosing a Method:</strong> First eliminate the disturbance source itself, next build in inherent insensitivity, and finally apply feedback, opposing inputs, filtering, or calculated correction to whatever residual disturbance remains.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>I-F-C-F-O:</strong> Insensitivity, Feedback, Correction, Filtering, Opposing inputs (+ shielding, earthing, twisted leads).',
      '<strong>Feedback Condition:</strong> K<sub>A</sub>K<sub>F</sub> &gg; 1 makes y &asymp; x/K<sub>F</sub> (requires stable K<sub>F</sub>).',
      '<strong>Opposing Examples:</strong> Dummy strain gauge; NTC resistor in series with millivoltmeter.'
    ],
    equations: 'y = KA·x / (1 + KA·KF) ≈ x / KF | KF=0.1, KA: 1000 -> 900 gives y/x: 9.90 -> 9.89 (~0.1% change)',
    bullets: [
      'Price paid: reduced overall sensitivity, extra components, instability risk.',
      'Order: Remove source -> Insensitivity -> Compensate/correct.'
    ]
  },
  memory: {
    mnemonic: 'I-F-C-F-O',
    expansion: [
      'I — Inherent insensitivity (low-temp-coeff alloy)',
      'F — Feedback (high-gain negative feedback, y ≈ x/KF)',
      'C — Calculated output correction (microprocessor compensation)',
      'F — Filtering (anti-vibration mounts, thermal shields, RC filters)',
      'O — Opposing inputs (dummy gauge, NTC thermistor)'
    ],
    story: 'Guard a concert mic using I-F-C-F-O: pick an Insensitive mic, add Feedback control, digitally Correct echo, Filter crowd rumble, and wire Opposing balanced cables!',
    flow: 'Source Removal -> Inherent Insensitivity -> Feedback / Opposing / Filtering / Correction',
    revise30s: [
      'Open loop: 10% drop in KA -> 10% drop in y.',
      'Closed loop (KF=0.1): 10% drop in KA -> 0.1% change in y.',
      'Dummy gauge cancels temperature via Wheatstone bridge symmetry.'
    ]
  },
  flashcards: [
    { front: 'List the 5 methods in "I-F-C-F-O".', back: 'Inherent insensitivity, High-gain negative Feedback, Calculated output Correction, Signal Filtering, and Opposing inputs.' },
    { front: 'Why must KF be highly stable in high-gain negative feedback?', back: 'Because y ≈ x/KF when KA·KF >> 1, so output depends inversely on KF while ignoring KA drift.' },
    { front: 'What happens to y/x if KA drops 10% from 1000 to 900 when KF = 0.1?', back: 'It moves from 1000/101 = 9.90 to 900/91 = 9.89 (only ~0.1% change).' }
  ],
  quiz: [
    {
      q: 'Adding a dummy strain gauge in an adjacent Wheatstone bridge arm is an example of:',
      options: ['Signal filtering', 'Opposing inputs', 'Inherent insensitivity', 'Open-loop gain'],
      answer: 1,
      explain: 'The dummy gauge experiences identical temperature strain and generates an equal opposing effect in the bridge.'
    },
    {
      q: 'What is the main drawback of high-gain negative feedback?',
      options: ['Higher forward sensitivity', 'Potential instability and reduced overall sensitivity', 'Eliminates need for feedback stability', 'Requires no power'],
      answer: 1,
      explain: 'Closing the loop reduces overall sensitivity (y ≈ x/KF), adds components, and risks oscillation if loop stability is poor.'
    }
  ],
  selfTest: [
    { q: 'Derive/show numerically how negative feedback stabilizes KA drift.', a: 'With KF=0.1, KA=1000 -> y/x = 9.90. Dropping KA 10% to 900 gives 900/91 = 9.89 (only ~0.1% shift).' },
    { q: 'Give practical examples of Filtering and Opposing inputs.', a: 'Filtering: anti-vibration mounts, RC filters, thermal shields. Opposing: dummy strain gauge, NTC series resistor for millivoltmeter.' },
    { q: 'In what sequence should an engineer tackle disturbing inputs?', a: 'First remove the source, then use inherent insensitivity, then apply compensation or calculated correction.' }
  ],
  commonMistakes: [
    'Forgetting that feedback gain KF itself must be ultra-stable against modifying inputs.',
    'Omitting the worked numerical example (KA=1000->900, KF=0.1).',
    'Leaving out shielding, earthing, and twisted leads alongside the 5 main methods.'
  ]
});
