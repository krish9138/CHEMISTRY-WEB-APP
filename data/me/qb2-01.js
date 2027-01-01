window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q1',
  unit: 'QB-2',
  code: 'QB2-Q1',
  marks: 7,
  title: 'Proving Ring Force Standard (Principle, Formula & Calibration)',
  keywords: 'proving ring forged alloy steel loading bosses micrometer anvil vibrating reed deflection delta 0.149 R3 EI b t3 12 2 kN 2000 kN CBR UTM calibration temperature modulus',
  diagrams: [
    {
      title: 'Proving Ring with Vibrating Reed & Micrometer Anvil',
      caption: 'Fig. 2.1: Elastic forged alloy-steel proving ring showing upper/lower integral bosses, mean radius R, deflection δ, section b × t, vibrating reed clamp, and precision micrometer',
      drawSteps: [
        'Draw the circular elastic alloy-steel ring with mean radius R, integral top and bottom loading bosses, and axial load arrows F.',
        'Add the cross-section inset (b × t) on the left and the dashed compressed ring profile showing diametral deflection δ.',
        'Draw the vibrating steel reed mounted on the inner left reed clamp, extending toward the centre.',
        'Mount the precision micrometer head and anvil on the inner right wall facing the vibrating reed tip.',
        'Label all 10+ specified parts cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb201-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb201-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">PROVING RING FORCE STANDARD (WITH VIBRATING REED &amp; MICROMETER)</text>

        <!-- Step 1: Elastic Ring + Bosses + Load F -->
        <g data-step="1">
          <!-- Upper & Lower Integral Bosses -->
          <rect x="412" y="72" width="76" height="44" rx="4" fill="url(#qb201-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="412" y="424" width="76" height="44" rx="4" fill="url(#qb201-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Outer and Inner Circles of Ring -->
          <circle cx="450" cy="270" r="160" fill="#f0fdfa" fill-opacity="0.35" stroke="#0f172a" stroke-width="2.6"/>
          <circle cx="450" cy="270" r="130" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Load arrows F -->
          <line x1="450" y1="40" x2="450" y2="70" stroke="#0F766E" stroke-width="3.2" marker-end="url(#qb201-arr)"/>
          <line x1="450" y1="504" x2="450" y2="470" stroke="#0F766E" stroke-width="3.2" marker-end="url(#qb201-arr)"/>
        </g>

        <!-- Step 2: Section b x t inset, Mean Radius R & Deflection delta -->
        <g data-step="2">
          <!-- Dashed deflected ring under compression -->
          <ellipse cx="450" cy="270" rx="154" ry="136" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6,4"/>
          <!-- Mean radius R arrow -->
          <line x1="450" y1="270" x2="346" y2="168" stroke="#0284C7" stroke-width="2" marker-end="url(#qb201-arr)"/>
          <circle cx="450" cy="270" r="3" fill="#0f172a"/>
          <!-- Deflection delta indicator at top boss inner face -->
          <line x1="450" y1="140" x2="450" y2="162" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb201-arr)"/>
          <!-- Section b x t box -->
          <rect x="64" y="182" width="126" height="106" rx="8" fill="#f8fafc" stroke="#0F766E" stroke-width="1.6"/>
          <text x="127" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Ring Section</text>
          <rect x="94" y="220" width="66" height="32" fill="url(#qb201-hatch)" stroke="#0f172a" stroke-width="2"/>
          <text x="127" y="274" text-anchor="middle" font-size="11" font-weight="700">Width b &times; Thick t</text>
        </g>

        <!-- Step 3: Vibrating Reed & Clamp -->
        <g data-step="3">
          <rect x="318" y="248" width="22" height="44" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="340" y="266" width="84" height="8" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Vibration arcs -->
          <path d="M 412 254 Q 422 260 422 270 Q 422 280 412 286" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2"/>
          <circle cx="424" cy="270" r="4" fill="#d97706"/>
        </g>

        <!-- Step 4: Micrometer Head & Anvil -->
        <g data-step="4">
          <rect x="556" y="250" width="24" height="40" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Anvil stem -->
          <rect x="434" y="265" width="38" height="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Micrometer barrel & thimble head -->
          <rect x="472" y="258" width="84" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <line x1="484" y1="258" x2="484" y2="268" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="496" y1="258" x2="496" y2="268" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="508" y1="258" x2="508" y2="268" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="518" y="250" width="38" height="40" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="537" y="274" text-anchor="middle" font-size="10" font-weight="700">HEAD</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="488" y="42" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="552" y="58" text-anchor="middle" fill="#0F766E">Applied Load F</text>
          </g>
          <g class="svg-label-item">
            <line x1="488" y1="92" x2="554" y2="92" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="556" y="78" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="632" y="94" text-anchor="middle">Upper Loading Boss</text>
          </g>
          <g class="svg-label-item">
            <line x1="398" y1="218" x2="366" y2="188" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="304" y="182" width="120" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="364" y="197" text-anchor="middle" fill="#0284C7">Mean Radius R</text>
          </g>
          <g class="svg-label-item">
            <line x1="462" y1="154" x2="546" y2="146" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="548" y="134" width="156" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="626" y="150" text-anchor="middle" fill="#dc2626">Deflection &delta; (Axial)</text>
          </g>
          <g class="svg-label-item">
            <line x1="324" y1="248" x2="254" y2="152" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="150" y="132" width="112" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="206" y="148" text-anchor="middle">Reed Clamp</text>
          </g>
          <g class="svg-label-item">
            <line x1="382" y1="274" x2="288" y2="334" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="148" y="324" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="219" y="340" text-anchor="middle" fill="#b45309">Vibrating Reed</text>
          </g>
          <g class="svg-label-item">
            <line x1="450" y1="275" x2="450" y2="342" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="414" y="342" width="72" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="450" y="357" text-anchor="middle">Anvil</text>
          </g>
          <g class="svg-label-item">
            <line x1="538" y1="250" x2="640" y2="210" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="642" y="196" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="717" y="212" text-anchor="middle">Micrometer Head</text>
          </g>
          <g class="svg-label-item">
            <line x1="600" y1="312" x2="656" y2="312" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="658" y="298" width="156" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="736" y="314" text-anchor="middle">Forged Steel Ring</text>
          </g>
          <g class="svg-label-item">
            <line x1="488" y1="446" x2="554" y2="446" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="556" y="432" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="632" y="448" text-anchor="middle">Lower Loading Boss</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="28" y="492" width="330" height="26" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="193" y="509" text-anchor="middle">&delta; &asymp; 0.149 F·R&sup3; / (E·I) | I = b·t&sup3; / 12</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: PROVING RING</text>
        <rect x="415" y="75" width="70" height="40" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="415" y="415" width="70" height="40" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="450" cy="265" r="150" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <circle cx="450" cy="265" r="122" fill="none" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="450" cy="265" rx="142" ry="125" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
        <line x1="450" y1="40" x2="450" y2="75" stroke="#0F766E" stroke-width="3"/><line x1="450" y1="490" x2="450" y2="455" stroke="#0F766E" stroke-width="3"/>
        <rect x="330" y="261" width="90" height="8" fill="#fef3c7" stroke="#0f172a"/>
        <rect x="465" y="254" width="105" height="22" fill="#e2e8f0" stroke="#0f172a"/>
        <text x="275" y="268" font-size="12" font-weight="700">Reed &amp; Clamp</text>
        <text x="595" y="268" font-size="12" font-weight="700">Micrometer + Anvil</text>
        <text x="450" y="518" text-anchor="middle" font-size="13" font-weight="700">&delta; &asymp; 0.149 F·R&sup3; / (EI) &nbsp;|&nbsp; I = bt&sup3;/12 &nbsp;|&nbsp; F = K·&delta;</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Introduction, Principle & Construction',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Introduction &amp; Principle:</strong> A <strong>proving ring</strong> is a high-precision elastic force standard used to calibrate testing machines and load cells. It works on the principle that a forged elastic steel ring deflects across its loaded diameter in direct proportion to the applied axial force.
        </div>
        <h4>Construction</h4>
        <ul>
          <li>A circular <strong>forged alloy-steel ring</strong> machined with integral external <strong>top and bottom loading bosses</strong> (eliminating loose-joint play).</li>
          <li>A precision <strong>micrometer screw and anvil</strong> mounted radially on one inner side of the ring.</li>
          <li>A cantilevered <strong>vibrating steel reed</strong> clamped radially on the opposite inner wall so its free tip reaches just beside the micrometer anvil.</li>
        </ul>
        <p><strong>Alternative Deflection Sensors &amp; Capacity:</strong> Ring deflection may also be sensed via a dial gauge, LVDT, or bonded strain gauges. Standard designs span capacities from <strong>2 kN to 2000 kN</strong>.</p>
      `
    },
    {
      heading: '2. Working Steps & Thin-Ring Deflection Equations',
      icon: '&#129518;',
      html: `
        <ol>
          <li><strong>Zero Reading:</strong> With zero load, pluck the vibrating reed and advance the micrometer gently until the anvil just touches and damps the reed (audible buzz ceases); note initial reading.</li>
          <li><strong>Apply Load:</strong> Apply axial compressive (or tensile) force F through the bosses; the ring shortens (or lengthens) across its loaded diameter.</li>
          <li><strong>Repeat Touching:</strong> Pluck the reed again and re-adjust the micrometer until it barely damps the reed; record final reading.</li>
          <li><strong>Determine Force:</strong> The micrometer difference gives radial deflection <strong>&delta;</strong>, from which force is read using the ring's calibration chart or constant <strong>F = K&middot;&delta;</strong>.</li>
        </ol>
        <div class="me-eq">
          <strong>Thin-Ring Deflection Formula:</strong><br>
          &delta; = (<span class="me-frac"><span class="me-num">&pi;</span><span class="me-den">4</span></span> &minus; <span class="me-frac"><span class="me-num">2</span><span class="me-den">&pi;</span></span>)
          <span class="me-frac"><span class="me-num">F&middot;R&sup3;</span><span class="me-den">E&middot;I</span></span>
          &asymp; <strong>0.149 <span class="me-frac"><span class="me-num">F&middot;R&sup3;</span><span class="me-den">E&middot;I</span></span></strong>
          &nbsp;&nbsp;(where R = mean radius, I = <span class="me-frac"><span class="me-num">b&middot;t&sup3;</span><span class="me-den">12</span></span>)<br>
          Equivalent diameter form (D = 2R): &nbsp;
          &delta; = (<span class="me-frac"><span class="me-num">&pi;</span><span class="me-den">2</span></span> &minus; <span class="me-frac"><span class="me-num">4</span><span class="me-den">&pi;</span></span>)
          <span class="me-frac"><span class="me-num">F&middot;D&sup3;</span><span class="me-den">16 E I</span></span>
          &nbsp;&rArr;&nbsp; Hence <strong>F = K&middot;&delta;</strong>
        </div>
      `
    },
    {
      heading: '3. Design Notes, Calibration, Temp Correction & Uses',
      icon: '&#128295;',
      html: `
        <ul>
          <li><strong>Why Use a Ring?</strong> A ring gives a vastly larger, easily measurable elastic deflection than a straight solid bar under the same load, and works equally well in both tension and compression.</li>
          <li><strong>Ring Calibration:</strong> Load the ring using certified dead weights or a primary standard calibration machine, log micrometer readings at incremental loads, plot force vs. deflection, and establish the ring calibration constant <strong>K</strong>.</li>
          <li><strong>Temperature Correction:</strong> Because steel's Young's modulus <em>E</em> decreases as temperature increases, a temperature correction factor relative to the calibration temperature must be applied to field readings.</li>
        </ul>
        <div class="block-adv"><strong>Advantages:</strong> Mechanically simple, highly accurate, long-term stable, portable, requires no electrical power.</div>
        <div class="block-lim"><strong>Limitations:</strong> Suitable for static loads only, needs temperature correction, slow manual reading dependent on operator touch/ear skill, permanently damaged by overload.</div>
        <p><strong>Applications:</strong> Calibrating universal testing machines (UTMs) and geotechnical soil California Bearing Ratio (CBR) / triaxial testing rigs.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Standard:</strong> Forged alloy steel ring + integral bosses + micrometer + vibrating reed (2 kN – 2000 kN).',
      '<strong>Why Ring:</strong> Much larger measurable deflection than solid bar; works in tension & compression.',
      '<strong>Corrections:</strong> Calibrate for real K (F=Kδ); apply temp factor because E falls as T rises.'
    ],
    equations: 'δ = (π/4 − 2/π)·FR³/(EI) ≈ 0.149 FR³/(EI) | I = bt³/12 | F = K·δ',
    bullets: [
      '4 Steps: zero reed/micrometer -> apply load -> repeat damp touch -> subtract for δ.',
      'Static loads only; calibrates UTMs and CBR soil rigs.'
    ]
  },
  memory: {
    mnemonic: 'Ring shrinks, reed sings, micrometer measures.',
    expansion: [
      'Ring shrinks — Forged steel ring shortens axially by δ ≈ 0.149 FR³/(EI)',
      'Reed sings — Plucked reed vibrates until damped silently by anvil',
      'Micrometer measures — Difference gives δ; F = K·δ (+ temp correction)'
    ],
    story: 'Think of tuning a guitar string inside a steel ring: pluck the reed until the micrometer tip softly stops the hum, then squeeze the ring and see how far the screw moved!',
    flow: 'Pluck & Zero Reed -> Apply Load F -> Ring Deflects δ -> Re-touch Reed -> Read Δ -> F = K·δ',
    revise30s: [
      'Alternate sensors: dial gauge, LVDT, strain gauges.',
      'E falls when temperature rises -> temperature correction needed.',
      'Limits: static only, manual skill, overload damage.'
    ]
  },
  flashcards: [
    { front: 'Write both thin-ring deflection formulas (radius R and diameter D) plus I.', back: 'δ = (π/4 - 2/π)·FR³/(EI) ≈ 0.149 FR³/(EI) and δ = (π/2 - 4/π)·FD³/(16EI), where I = bt³/12.' },
    { front: 'Why is a proving ring shaped as a ring instead of a solid straight bar?', back: 'A ring yields a much larger, easily measurable deflection under identical force and works in both compression and tension.' },
    { front: 'Why does a proving ring require temperature correction?', back: 'Steel\'s elastic modulus E decreases slightly as temperature rises, altering deflection for the same force.' }
  ],
  quiz: [
    {
      q: 'What is the role of the vibrating steel reed inside a precision proving ring?',
      options: ['Generate electrical voltage', 'Provide repeatable touch-sensing so the micrometer damps it consistently', 'Measure ambient temperature', 'Hold hydraulic oil'],
      answer: 1,
      explain: 'Damping the vibrating reed gives consistent, backlash-free mechanical contact sensing for each micrometer reading.'
    },
    {
      q: 'Which field correction must be applied when using a proving ring away from its calibration temperature?',
      options: ['Barometric pressure', 'Gravity correction', 'Elastic modulus temperature correction', 'Eddy current correction'],
      answer: 2,
      explain: 'Young\'s modulus E falls as temperature increases, so force readings are corrected relative to calibration temperature.'
    }
  ],
  selfTest: [
    { q: 'List the 4 working steps to read a proving ring.', a: 'Zero micrometer by touching vibrating reed; apply load so ring deflects; repeat touching damped reed; take reading difference δ and convert via calibration chart / F = Kδ.' },
    { q: 'How is a real proving ring calibrated?', a: 'Apply certified dead weights or a standard machine, record micrometer readings, plot F vs. δ, and extract constant K.' },
    { q: 'State two advantages, three limitations, and two applications.', a: 'Advantages: accurate, stable, portable, no power. Limitations: static loads only, needs temp correction, manual skill, overload damage. Applications: UTM calibration, CBR soil testing.' }
  ],
  commonMistakes: [
    'Writing I = tb³/12 instead of bt³/12 (radial thickness t is cubed!).',
    'Omitting the vibrating reed clamp and anvil on the internal horizontal axis.',
    'Forgetting the equivalent diameter form δ = (π/2 - 4/π)·FD³/(16EI).'
  ]
});
