window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q22',
  unit: 'QB-3',
  code: 'QB3-Q22',
  marks: 8,
  title: 'Stroboscope: Persistence of Vision, Equations & High-Speed Method',
  keywords: 'Stroboscope strobotac persistence of vision slotted disc oscillator flash tube reflector N = 60 f highest frequency 2f two marks sub-multiple 25 Hz 1500 rpm high speed m steps slow motion safety',
  diagrams: [
    {
      title: 'Mechanical Slotted-Disc & Electrical Strobotac Non-Contact Speed Measurement',
      caption: 'Fig. 3.22: (a) Mechanical slotted disc driven by variable-speed motor; (b) Electronic Strobotac with adjustable oscillator, trigger, flash tube & reflector freezing rotating shaft mark (25 Hz -> 1500 rpm)',
      drawSteps: [
        'Draw Setup (a) at top-left: Rotating Marked Shaft viewed by human Eye through a spinning Slotted Disc driven by a variable-speed Motor.',
        'Draw Setup (b) at bottom-left: Electronic Strobotac containing Adjustable Oscillator, Trigger, Strobe Flash Tube + Reflector, and Frequency Dial illuminating a spinning shaft.',
        'Draw the 3 Synchronism Visual Marks on top-right: f = N/60 (1 still mark -> true N), f = N/120 sub-multiple (still gives 1 mark -> test 2f!), and f = 2N/60 (2 still marks).',
        'Add bottom-right Equations (N = 60f, n = f1·f2·(m−1)/(f1−f2), 25 Hz -> 1500 rpm) + Rotating Safety Warning, and 10+ crisp labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb322-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">STROBOSCOPE: MECHANICAL DISC &amp; ELECTRICAL STROBOTAC</text>

        <!-- Step 1: Mechanical Slotted-Disc Stroboscope (Top Left x=178..552) -->
        <g data-step="1">
          <rect x="178" y="52" width="376" height="190" rx="10" fill="#f8fafc" stroke="#0284C7" stroke-width="1.8"/>
          <text x="366" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">(a) Mechanical Slotted-Disc Stroboscope</text>

          <!-- Eye -->
          <path d="M 206 154 Q 230 136 254 154 Q 230 172 206 154 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <circle cx="230" cy="154" r="6" fill="#0284C7"/>

          <!-- Line of Sight through Slot -->
          <line x1="256" y1="154" x2="454" y2="154" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#qb322-arr)"/>

          <!-- Slotted Spinning Disc + Motor -->
          <ellipse cx="328" cy="154" rx="12" ry="52" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Open Optical Slot -->
          <rect x="315" y="146" width="26" height="14" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
          <rect x="304" y="208" width="48" height="24" rx="4" fill="#475569" stroke="#0f172a"/>
          <text x="328" y="224" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Motor</text>

          <!-- Target Marked Shaft -->
          <circle cx="486" cy="154" r="32" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="486" cy="154" r="5" fill="#0f172a"/>
          <line x1="486" y1="154" x2="486" y2="124" stroke="#dc2626" stroke-width="4"/>
          <text x="486" y="204" text-anchor="middle" font-size="10" font-weight="700">Viewing f = rps &times; slots</text>
        </g>

        <!-- Step 2: Electrical Strobotac Unit (Bottom Left x=178..552) -->
        <g data-step="2">
          <rect x="178" y="254" width="376" height="270" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="366" y="276" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) Electrical Stroboscope (Strobotac)</text>

          <!-- Adjustable Oscillator + Calibrated Frequency Dial -->
          <rect x="196" y="302" width="128" height="84" rx="6" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <text x="260" y="324" text-anchor="middle" font-size="10.8" font-weight="700" fill="#115E59">Oscillator</text>
          <circle cx="260" cy="356" r="20" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="260" y1="356" x2="274" y2="342" stroke="#dc2626" stroke-width="2.4"/>
          <text x="260" y="382" text-anchor="middle" font-size="9" font-weight="700">Freq. Dial (Hz)</text>

          <!-- Trigger Circuit Block -->
          <rect x="196" y="406" width="128" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="260" y="432" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Pulse Trigger</text>
          <line x1="260" y1="386" x2="260" y2="406" stroke="#0f172a" stroke-width="2"/>
          <polyline points="324,428 358,428 358,368" fill="none" stroke="#0f172a" stroke-width="2"/>

          <!-- Strobe Reflector Parabolic Cup & Xenon Flash Tube -->
          <path d="M 358 314 Q 408 314 408 360 Q 408 406 358 406 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <circle cx="384" cy="360" r="14" fill="#fde047" stroke="#dc2626" stroke-width="2.2"/>
          <!-- Flash Beams -->
          <line x1="408" y1="342" x2="466" y2="332" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#qb322-arr)"/>
          <line x1="408" y1="360" x2="466" y2="360" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#qb322-arr)"/>
          <line x1="408" y1="378" x2="466" y2="388" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#qb322-arr)"/>

          <!-- Illuminated Target Marked Shaft -->
          <circle cx="502" cy="360" r="34" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="502" cy="360" r="5" fill="#0f172a"/>
          <line x1="502" y1="360" x2="502" y2="328" stroke="#dc2626" stroke-width="4.2"/>

          <!-- Warning Strip -->
          <rect x="196" y="468" width="340" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="366" y="486" text-anchor="middle" font-size="10.2" font-weight="700" fill="#991b1b">SAFETY WARNING: Appears frozen while spinning!</text>
          <text x="366" y="502" text-anchor="middle" font-size="10" fill="#991b1b">NEVER touch shaft | Photosensitive flicker hazard</text>
        </g>

        <!-- Step 3: Synchronism Conditions, Equations & High-Speed Unknown Rule (Right Side) -->
        <g data-step="3">
          <rect x="570" y="52" width="310" height="472" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="725" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Synchronism &amp; Equations</text>

          <!-- 3 Apparent Views -->
          <circle cx="624" cy="126" r="24" fill="#fef3c7" stroke="#0F766E" stroke-width="2"/>
          <line x1="624" y1="126" x2="624" y2="104" stroke="#dc2626" stroke-width="3.5"/>
          <text x="664" y="120" font-size="10.8" font-weight="700" fill="#0F766E">Highest f = 1 still mark</text>
          <text x="664" y="136" font-size="10.5" font-weight="700">True N = 60 &middot; f (rpm)</text>

          <circle cx="624" cy="194" r="24" fill="#fef3c7" stroke="#dc2626" stroke-width="2"/>
          <line x1="624" y1="194" x2="624" y2="172" stroke="#dc2626" stroke-width="3.5"/>
          <line x1="624" y1="194" x2="624" y2="216" stroke="#dc2626" stroke-width="3.5"/>
          <text x="664" y="188" font-size="10.8" font-weight="700" fill="#dc2626">Double Check: 2f &rarr; 2 marks!</text>
          <text x="664" y="204" font-size="10">(Proves f is not sub-multiple)</text>

          <line x1="588" y1="234" x2="862" y2="234" stroke="#cbd5e1"/>
          <text x="725" y="260" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">Unknown High Speed (f1 &gt; f2, m steps):</text>
          <text x="725" y="284" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">n = f1&middot;f2&middot;(m &minus; 1) / (f1 &minus; f2)</text>

          <rect x="590" y="308" width="270" height="72" rx="6" fill="#ffffff" stroke="#0F766E"/>
          <text x="725" y="330" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Worked Numerical</text>
          <text x="725" y="350" text-anchor="middle" font-size="10.8">Highest single still image at f = 25 Hz:</text>
          <text x="725" y="368" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">N = 60 &times; 25 = 1500 rpm</text>

          <text x="588" y="408" font-size="10.5" font-weight="700" fill="#b45309">&bull; Slow Motion Inspection:</text>
          <text x="594" y="424" font-size="10">Offset f slightly from speed &rarr; apparent</text>
          <text x="594" y="438" font-size="10">speed equals |f_shaft &minus; f_flash|.</text>

          <text x="588" y="466" font-size="10.5" font-weight="700" fill="#0F766E">&bull; Uses &amp; Limits:</text>
          <text x="594" y="482" font-size="10">Motors, fans, gears, vibration, printing.</text>
          <text x="594" y="498" font-size="10">Needs dim light, steady rpm, harm. caution.</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="84" x2="228" y2="146" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="88" text-anchor="middle">Observer Eye</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="138" x2="320" y2="152" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="142" text-anchor="middle" fill="#0284C7">Slotted Disc + Motor</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="194" x2="480" y2="174" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="198" text-anchor="middle" fill="#b45309">Marked Rotating Shaft</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="252" x2="196" y2="334" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="240" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="256" text-anchor="middle" fill="#0F766E">Oscillator &amp; Freq. Dial</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="312" x2="196" y2="424" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="300" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="316" text-anchor="middle" fill="#b45309">Electronic Trigger</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="370" x2="358" y2="358" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="358" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="374" text-anchor="middle">Flash Tube &amp; Reflector</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="428" x2="600" y2="128" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="416" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="432" text-anchor="middle" fill="#dc2626">2f Harmonic Verification</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="486" x2="196" y2="490" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="474" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="490" text-anchor="middle" fill="#dc2626">Touch Safety Warning</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: MECHANICAL DISC &amp; ELECTRICAL STROBOTAC</text>
        <rect x="65" y="75" width="380" height="165" fill="none" stroke="#0284C7" stroke-width="2"/><text x="255" y="98" text-anchor="middle" font-weight="700">(a) Mechanical Slotted Disc</text>
        <text x="105" y="165" font-weight="700">Eye</text><line x1="145" y1="160" x2="365" y2="160" stroke="#dc2626" stroke-dasharray="4,2"/>
        <ellipse cx="220" cy="160" rx="10" ry="42" fill="#cbd5e1" stroke="#0f172a"/><rect x="208" y="152" width="24" height="14" fill="#fff"/>
        <text x="220" y="220" text-anchor="middle" font-size="11">Disc + Motor (f=rps&times;slots)</text>
        <circle cx="390" cy="160" r="28" fill="#fef3c7" stroke="#0f172a"/><line x1="390" y1="160" x2="390" y2="132" stroke="#dc2626" stroke-width="3"/><text x="390" y="205" text-anchor="middle" font-size="11">Marked Shaft</text>
        <rect x="65" y="265" width="380" height="185" fill="none" stroke="#0F766E" stroke-width="2"/><text x="255" y="288" text-anchor="middle" font-weight="700">(b) Electrical Strobotac</text>
        <rect x="90" y="315" width="110" height="54" fill="none" stroke="#0f172a"/><text x="145" y="346" text-anchor="middle" font-size="11">Oscillator + Dial</text>
        <rect x="90" y="382" width="110" height="36" fill="#fef3c7" stroke="#0f172a"/><text x="145" y="405" text-anchor="middle" font-size="11">Trigger</text>
        <path d="M 245 315 Q 285 315 285 355 Q 285 395 245 395 Z" fill="#cbd5e1" stroke="#0f172a"/><text x="265" y="416" text-anchor="middle" font-size="11">Flash + Reflector</text>
        <circle cx="390" cy="355" r="28" fill="#fef3c7" stroke="#0f172a"/><line x1="390" y1="355" x2="390" y2="327" stroke="#dc2626" stroke-width="3"/>
        <text x="670" y="170" text-anchor="middle" font-size="14" font-weight="700">Highest 1 mark: N = 60f (2f &rarr; 2 marks)</text>
        <text x="670" y="210" text-anchor="middle" font-size="13.5" font-weight="700">High Speed: n = f1&middot;f2&middot;(m&minus;1)/(f1&minus;f2)</text>
        <text x="670" y="250" text-anchor="middle" font-size="13">Ex: 25 Hz &rArr; N = 60&times;25 = 1500 rpm</text>
        <text x="670" y="295" text-anchor="middle" font-size="12" fill="#dc2626" font-weight="700">NEVER touch apparently still spinning shaft!</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Mechanical vs. Strobotac Types & Synchronism',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Persistence of Vision):</strong> If a rotating reference mark on a shaft is illuminated or sighted only at brief periodic instants matching its exact rotation period, the human eye integrates consecutive glimpses and perceives the rotating mark completely stationary.
        </div>
        <ul>
          <li><strong>Two Types:</strong>
            <ul>
              <li><strong>Mechanical Slotted-Disc Stroboscope:</strong> A variable-speed electric motor spins a multi-slotted opaque disc before the eye; viewing frequency <em>f = disc rev/s &times; number of slots</em>.</li>
              <li><strong>Electrical Stroboscope (Strobotac):</strong> An adjustable electronic oscillator with frequency dial triggers high-intensity microsecond xenon/LED bursts from a flash tube &amp; parabolic reflector.</li>
            </ul>
          </li>
          <li><strong>Synchronism Condition:</strong> A single stationary image appears when flash frequency equals exact shaft rotation frequency—or any exact integer sub-multiple (<em>f/2, f/3...</em>). Conversely, <em>k</em> equally spaced still images appear when flash frequency is <em>k</em> times rotation speed.</li>
        </ul>
      `
    },
    {
      heading: '2. Speed Equations, Harmonic Check, Unknown High Speed & Example',
      icon: '&#129518;',
      html: `
        <ol>
          <li>Paint or chalk one radial reference mark on the rotating shaft and steadily raise flash frequency until one crisp stationary mark appears.</li>
          <li>Find the <strong>highest frequency</strong> giving one stationary image and verify that doubling to <strong>2f shows two still marks</strong> (confirming <em>f</em> is not a sub-multiple harmonic!).</li>
          <li><strong>Slow Motion:</strong> Shifting flash frequency slightly away from shaft frequency makes mechanisms glide in apparent slow motion at a rate equal to the frequency difference—ideal for inspecting belt slip, gears, and valves live.</li>
        </ol>
        <div class="me-eq">
          Shaft Speed (highest single-image freq. <em>f</em>): &nbsp; <strong>N = 60 &middot; f &nbsp;(rpm)</strong><br>
          Unknown High Speed (successive single images at <em>f<sub>1</sub> &gt; f<sub>2</sub></em>, <em>m</em> steps apart): &nbsp;
          <strong>n = <span class="me-frac"><span class="me-num">f<sub>1</sub> &middot; f<sub>2</sub> &middot; (m &minus; 1)</span><span class="me-den">f<sub>1</sub> &minus; f<sub>2</sub></span></span></strong><br>
          <strong>Worked Example:</strong> Highest single stationary image observed at <em>f = 25 Hz</em>:<br>
          <strong>N = 60 &times; 25 = 1500 rpm</strong>
        </div>
      `
    },
    {
      heading: '3. Advantages, Limitations, Safety Warning & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Zero mechanical contact, zero torque loading on fragile micro-motors, extremely wide measurable rpm span, and allows live visual slow-motion inspection.</div>
        <div class="block-lim"><strong>Limitations:</strong> Requires subdued/dim ambient lighting, prone to integer harmonic confusion unless checked at <em>2f</em>, shaft speed must stay steady during matching, and bright strobe flashes can trigger seizures in photosensitive observers.</div>
        <div class="block-lim"><strong>CRITICAL SAFETY WARNING:</strong> Rotating shafts and cooling blades appear completely frozen and stationary under stroboscopic light while actually spinning at full destructive speed—<strong>NEVER reach out or touch any moving part!</strong></div>
        <p><strong>Applications:</strong> Motors, ventilation fans, high-speed gear teeth, vibration diagnostics, and web printing press registration checks.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Two Types:</strong> Mechanical (motor-driven slotted disc: f = rps×slots) vs Electrical Strobotac (oscillator + trigger + flash + reflector).',
      '<strong>Harmonic Trap Check:</strong> Take HIGHEST single-mark frequency f and confirm 2f shows TWO marks.',
      '<strong>Slow Motion & Safety:</strong> Slight Δf displays live slow motion; NEVER touch apparently stopped parts!'
    ],
    equations: 'N = 60·f | Unknown High Speed: n = f1·f2·(m−1)/(f1−f2) | Ex: 25 Hz → 1500 rpm',
    bullets: [
      'Non-contact, zero load, wide range; needs dim light & steady speed; photosensitive hazard.',
      'Uses: motors, fans, gears, vibration study, printing registration.'
    ]
  },
  memory: {
    mnemonic: 'One still mark at the highest flash.',
    expansion: [
      'Highest flash frequency f yielding ONE stationary mark equals true shaft rotation (N = 60f)',
      'Always test 2f to see TWO marks so a slow sub-multiple (f/2) does not trick you',
      'High unknown speed uses n = f1·f2·(m−1)/(f1−f2); NEVER touch apparently frozen shafts'
    ],
    story: 'Think of helicopter blades appearing frozen on camera: speed up the camera shutter/strobe until the LAST frequency shows one still blade (25 Hz = 1500 rpm), then double it to see two!',
    flow: 'Mark Shaft -> Raise f -> Highest 1-Mark -> Verify 2f=2 Marks -> N = 60f',
    revise30s: [
      '25 Hz -> 60 × 25 = 1500 rpm.',
      '2f gives 2 marks; k·f gives k marks; slight Δf shows live slow motion.',
      'Danger: parts look stopped while spinning fast + photosensitive flash hazard.'
    ]
  },
  flashcards: [
    { front: 'How do you guarantee a stroboscope single-image reading f is not a sub-multiple harmonic, and find rpm at 25 Hz?', back: 'Look for the highest flash frequency giving one stationary mark and check that doubling frequency to 2f produces two stationary marks. At f = 25 Hz, N = 60 × 25 = 1500 rpm.' },
    { front: 'State the high-speed stroboscope formula n when f1 > f2 are m steps apart, and slow-motion condition.', back: 'n = f1·f2·(m − 1) / (f1 − f2). Setting flash slightly off true speed reveals live slow-motion equal to frequency difference.' },
    { front: 'State two critical human safety hazards when operating an electrical stroboscope.', back: '(1) Rapidly spinning gears/blades appear completely stationary—never touch moving parts. (2) Repetitive flashes can trigger seizures in photosensitive people.' }
  ],
  quiz: [
    {
      q: 'What is the shaft rotational speed if the HIGHEST stroboscope frequency showing a single stationary mark is 25 Hz (and 50 Hz shows two marks)?',
      options: ['750 rpm', '1500 rpm', '3000 rpm', '25 rpm'],
      answer: 1,
      explain: 'Since 50 Hz confirms two marks, 25 Hz is fundamental synchronous speed: N = 60 × 25 = 1500 rpm.'
    },
    {
      q: 'When flash frequency is set slightly lower than shaft speed, what visual effect does the stroboscope produce?',
      options: ['Blank black screen', 'Apparent slow-motion forward rotation at a rate equal to the frequency difference', 'Double electrical voltage', 'Mechanical bearing seizure'],
      answer: 1,
      explain: 'A small offset Δf between rotation and flash rate allows inspecting high-speed mechanisms in slow motion.'
    }
  ],
  selfTest: [
    { q: 'Explain persistence-of-vision principle, mechanical slotted disc vs Strobotac, and 1500 rpm example.', a: 'Brief flashes once per revolution freeze mark visually. Mech: slotted disc motor (f=rps×slots). Elec: oscillator, trigger, flash tube, reflector, dial. Ex: 25 Hz highest single mark -> N = 60×25 = 1500 rpm.' },
    { q: 'Explain synchronism conditions, the 2f harmonic verification check, unknown high-speed equation, and slow motion.', a: '1 mark at f or sub-multiples; k marks at k·f. Verify 2f gives 2 marks. Unknown high speed: n=f1·f2·(m−1)/(f1−f2). Slight offset produces live slow motion.' },
    { q: 'List advantages, limitations, industrial safety warnings, and 4 applications of stroboscopes.', a: 'Merits: non-contact, zero load, wide range, visual inspection. Limits: dim light, harmonics, steady speed, photosensitive trigger. Safety: never touch frozen spinning parts. Uses: motors, fans, gears, vibration, printing.' }
  ],
  commonMistakes: [
    'Using just any flash frequency showing one still mark without checking 2f gives two marks.',
    'Writing f2 − f1 instead of f1 − f2 in the denominator of n = f1·f2·(m−1)/(f1−f2).',
    'Omitting the mechanical slotted-disc type or rotating-machinery touch safety warning.'
  ]
});
