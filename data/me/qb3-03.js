window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q3',
  unit: 'QB-3',
  code: 'QB3-Q3',
  marks: 7,
  title: 'Bimetallic Strip Thermometer (Cantilever & Helical)',
  keywords: 'Bimetallic strip thermal expansion brass invar nickel chrome steel curvature radius r = 2t/3(ah-al)(T-T0) helical spiral coil spindle pointer thermostats',
  diagrams: [
    {
      title: 'Cantilever Bimetallic Strip Deflection & Industrial Helical Dial Thermometer',
      caption: 'Fig. 3.3: (a) Cold vs Heated cantilever bending toward low-α Invar with radius r; (b) Industrial helical bimetal stem thermometer driving pointer & dial',
      drawSteps: [
        'Draw the clamped cantilever bimetallic strip on the top-left when COLD (flat, Brass αh on top, Invar αl on bottom).',
        'Draw the HEATED cantilever curving downward toward the lower-expansion Invar side, marking deflection δ and curvature radius r.',
        'Draw the industrial Helical Bimetallic Dial Thermometer on the bottom/right with protecting stem, fixed anchor, wound helical coil, rotating spindle, pointer, and °C dial.',
        'Add the sensitivity/radius of curvature equation box.',
        'Label all 9+ components cleanly with leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb303-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb303-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BIMETALLIC STRIP THERMOMETER (CANTILEVER &amp; HELICAL)</text>

        <!-- Step 1: Cantilever Cold vs Hot (Top Left Box) -->
        <g data-step="1">
          <rect x="180" y="54" width="352" height="224" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="356" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">(a) Cantilever Bimetallic Strip Principle</text>

          <!-- Clamp -->
          <rect x="206" y="102" width="18" height="128" fill="url(#qb303-hatch)" stroke="#0f172a" stroke-width="2"/>

          <!-- COLD flat strip -->
          <rect x="224" y="112" width="236" height="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
          <rect x="224" y="122" width="236" height="10" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
          <text x="468" y="126" font-size="11" font-weight="700" fill="#0f172a">Cold T0</text>

          <!-- HEATED curved strip bending down toward low-α Invar -->
          <path d="M 224 188 Q 346 188 452 246" fill="none" stroke="#b45309" stroke-width="9"/>
          <path d="M 224 197 Q 344 197 446 254" fill="none" stroke="#475569" stroke-width="9"/>
          <text x="458" y="254" font-size="11" font-weight="700" fill="#dc2626">Hot (T &gt; T0)</text>

          <!-- Deflection delta & Radius r -->
          <line x1="454" y1="132" x2="454" y2="244" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#qb303-arr)"/>
          <text x="464" y="196" font-size="11.5" font-weight="700" fill="#dc2626">&delta;</text>
          <text x="310" y="264" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0F766E">Radius r &rarr; bends toward low-&alpha; Invar</text>
        </g>

        <!-- Step 2: Formula & Sensitivity Inset (Top Right Box) -->
        <g data-step="2">
          <rect x="550" y="54" width="328" height="224" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="714" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Curvature &amp; Sensitivity Design</text>
          <text x="714" y="114" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">r &asymp; 2t / [3(&alpha;h &minus; &alpha;l)(T &minus; T0)]</text>
          <text x="714" y="138" text-anchor="middle" font-size="10.8" fill="#475569">t = total bonded strip thickness</text>
          <line x1="570" y1="154" x2="858" y2="154" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="714" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">High-&alpha;: Brass or Ni-Cr Steel | Low-&alpha;: Invar</text>
          <text x="714" y="202" text-anchor="middle" font-size="10.8">Higher sensitivity: larger (&alpha;h &minus; &alpha;l), longer &amp; thinner strip</text>
          <text x="714" y="224" text-anchor="middle" font-size="10.8">Why Helix? Large direct rotation without gears</text>
          <text x="714" y="246" text-anchor="middle" font-size="10.8" fill="#b45309">Range: &minus;50 to 500 &deg;C (Calibrate at 0 &amp; 100 &deg;C)</text>
        </g>

        <!-- Step 3: Industrial Helical Bimetallic Dial Thermometer (Bottom Half) -->
        <g data-step="3">
          <rect x="180" y="294" width="698" height="236" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <text x="529" y="318" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">(b) Industrial Helical Bimetal Stem &amp; Dial Thermometer</text>

          <!-- Protecting Stem Tube (Left horizontal cylinder) -->
          <rect x="220" y="394" width="380" height="44" rx="18" fill="#e2e8f0" fill-opacity="0.65" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Helical Bimetallic Coil wound inside stem -->
          <path d="M 248 416 C 258 396 270 396 278 416 C 286 436 298 436 306 416 C 314 396 326 396 334 416 C 342 436 354 436 362 416 C 370 396 382 396 390 416 C 398 436 410 436 418 416 C 426 396 438 396 446 416" fill="none" stroke="#d97706" stroke-width="3.6"/>
          <path d="M 248 416 C 258 396 270 396 278 416 C 286 436 298 436 306 416 C 314 396 326 396 334 416 C 342 436 354 436 362 416 C 370 396 382 396 390 416 C 398 436 410 436 418 416 C 426 396 438 396 446 416" fill="none" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,2"/>
          <!-- Fixed Anchor Pin at Tip -->
          <circle cx="244" cy="416" r="6" fill="#0f172a"/>
          <!-- Central Rotating Spindle -->
          <line x1="446" y1="416" x2="720" y2="416" stroke="#0f172a" stroke-width="4.5"/>
          <rect x="596" y="380" width="16" height="72" fill="url(#qb303-hatch)" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Circular Dial Case & Pointer on Right -->
          <circle cx="720" cy="416" r="88" fill="#f0fdfa" stroke="#0f172a" stroke-width="2.6"/>
          <circle cx="720" cy="416" r="76" fill="#ffffff" stroke="#0F766E" stroke-width="1.6"/>
          <!-- Tick marks -->
          <line x1="654" y1="416" x2="668" y2="416" stroke="#0f172a" stroke-width="2"/>
          <line x1="720" y1="346" x2="720" y2="360" stroke="#0f172a" stroke-width="2"/>
          <line x1="786" y1="416" x2="772" y2="416" stroke="#0f172a" stroke-width="2"/>
          <text x="676" y="420" font-size="10.5" font-weight="700">0</text>
          <text x="720" y="374" text-anchor="middle" font-size="10.5" font-weight="700">250</text>
          <text x="760" y="420" text-anchor="end" font-size="10.5" font-weight="700">500</text>
          <!-- Pointer Needle -->
          <polygon points="716,422 724,422 756,368" fill="#dc2626"/>
          <circle cx="720" cy="416" r="7" fill="#0f172a"/>
          <text x="720" y="468" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">&deg;C Dial</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels (Left Column x=16..162) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="162" y1="84" x2="215" y2="104" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="88" text-anchor="middle">Rigid Clamp Mount</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="126" x2="254" y2="117" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="114" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="130" text-anchor="middle" fill="#b45309">High-&alpha; Brass / Ni-Cr</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="172" x2="254" y2="128" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="160" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="176" text-anchor="middle">Low-&alpha; Invar (0.09&times;)</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="226" x2="282" y2="206" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="214" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="230" text-anchor="middle" fill="#dc2626">Curvature Radius r</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="316" x2="244" y2="416" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="304" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="320" text-anchor="middle">Fixed Tip Anchor</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="368" x2="310" y2="404" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="356" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="372" text-anchor="middle" fill="#b45309">Helical Bimetal Coil</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="420" x2="224" y2="420" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="408" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="424" text-anchor="middle">Protecting Metal Stem</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="474" x2="540" y2="416" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="462" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="478" text-anchor="middle" fill="#0F766E">Rotating Spindle &amp; Dial</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: BIMETALLIC CANTILEVER &amp; HELICAL DIAL</text>
        <rect x="80" y="80" width="350" height="200" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="115" y1="120" x2="360" y2="120" stroke="#b45309" stroke-width="6"/>
        <line x1="115" y1="126" x2="360" y2="126" stroke="#475569" stroke-width="6"/>
        <path d="M 115 170 Q 250 175 350 230" fill="none" stroke="#0f172a" stroke-width="8"/>
        <text x="240" y="106" font-weight="700">Brass (High &alpha;) / Invar (Low &alpha;)</text>
        <text x="360" y="246" font-weight="700" fill="#dc2626">Bends toward Invar (&delta;, radius r)</text>
        <rect x="110" y="355" width="360" height="60" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M 130 385 Q 150 360 170 385 T 210 385 T 250 385 T 290 385 T 330 385" fill="none" stroke="#b45309" stroke-width="3"/>
        <line x1="330" y1="385" x2="620" y2="385" stroke="#0f172a" stroke-width="3"/>
        <circle cx="690" cy="385" r="76" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="690" y1="385" x2="735" y2="345" stroke="#dc2626" stroke-width="3"/>
        <text x="690" y="425" text-anchor="middle" font-weight="700">Pointer &amp; Scale</text>
        <text x="290" y="445" text-anchor="middle" font-weight="700">Helical Strip in Protecting Stem</text>
        <text x="650" y="175" text-anchor="middle" font-size="14" font-weight="700">r &asymp; 2t / [3(&alpha;h &minus; &alpha;l)(T &minus; T0)]</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Metal Selection & Curvature Equation',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Two thin strips of metals having markedly different coefficients of thermal expansion (&alpha;<sub>h</sub> and &alpha;<sub>l</sub>) are rolled/welded solidly together. When heated, the differential elongation bends the strip sharply toward the metal with the <strong>lower expansion coefficient (&alpha;<sub>l</sub>)</strong>.
        </div>
        <ul>
          <li><strong>Common Metals:</strong> High-expansion strip is <strong>brass or nickel-chromium steel</strong>; low-expansion strip is <strong>Invar</strong> (36% Ni–Fe alloy).</li>
          <li><strong>Metal Requirements:</strong> Strong permanent metallurgical bonding, closely matched tensile/elastic strength, and zero hysteresis or permanent set across repeated thermal cycles.</li>
          <li><strong>Sensitivity Factors:</strong> Deflection sensitivity rises with a <strong>larger difference (&alpha;<sub>h</sub> &minus; &alpha;<sub>l</sub>)</strong>, a <strong>longer strip</strong>, and a <strong>thinner total strip thickness t</strong>.</li>
        </ul>
        <div class="me-eq">
          Radius of Curvature (equal thickness, similar elastic moduli): &nbsp;
          <strong>r &asymp; <span class="me-frac"><span class="me-num">2 t</span><span class="me-den">3 (&alpha;<sub>h</sub> &minus; &alpha;<sub>l</sub>)(T &minus; T<sub>0</sub>)</span></span></strong>
        </div>
      `
    },
    {
      heading: '2. Industrial Helical Construction, Working & Calibration',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Why a Helix?</strong> Winding a very long thin bimetallic strip into a tight <strong>helical or spiral coil</strong> produces large angular rotation inside a compact space and drives the dial pointer <strong>directly without gears</strong> (minimising backlash and friction).</li>
          <li><strong>Construction &amp; Working:</strong> One end of the helix is anchored to the tip of a stainless protecting stem; the free end attaches to an axial spindle carrying a balanced pointer over a &deg;C dial. Heating winds or unwinds the helix, rotating the spindle proportionally to temperature.</li>
          <li><strong>Calibration:</strong> Verify pointer readings in pure melting ice (0 &deg;C) and boiling steam (100 &deg;C) baths, shifting the zero/span pointer hub if needed.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Extremely rugged and shock-resistant, low cost, direct mechanical dial readout, and needs no external electrical power supply.</div>
        <div class="block-lim"><strong>Limitations:</strong> Lower accuracy than RTDs, relatively slow response due to stem thermal mass, risk of <strong>permanent set</strong> if overheated, unsuitable above ~500 &deg;C, and local indication only unless fitted with an auxiliary transmitter.</div>
        <p><strong>Applications:</strong> Electric iron &amp; oven thermostats, HVAC room thermostats, thermal circuit breakers, and robust industrial process dial thermometers (&minus;50 to 500 &deg;C).</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Bending Rule:</strong> High-&alpha; brass/Ni-Cr steel expands more, curving the strip toward low-&alpha; Invar.',
      '<strong>Why Helix:</strong> Packs a long sensitive strip into a compact stem to rotate the pointer directly without gears.',
      '<strong>Sensitivity:</strong> Larger (&alpha;h − &alpha;l), longer strip, thinner total thickness t.'
    ],
    equations: 'r ≈ 2t / [3(αh − αl)(T − T0)] | Metals: Brass / Ni-Cr Steel + Invar | Range: -50 to 500 °C',
    bullets: [
      'Requirements: strong metallurgical bond, similar elastic strength, cyclic stability.',
      'Rugged, cheap, no power; slow, lower accuracy, calibratable at ice & steam points.'
    ]
  },
  memory: {
    mnemonic: 'Bends toward the lazy (low-α) metal.',
    expansion: [
      'Lazy low-α Invar expands far less than active brass/Ni-Cr steel',
      'Differential length forces curvature r ≈ 2t/[3(αh − αl)(T − T0)] toward Invar',
      'Helical coil turns direct spindle and pointer without intermediate gears'
    ],
    story: 'Hold hands with a fast sprinter (Brass) on the outside lane and a slow walker (Invar) on the inside lane—the pair naturally curves inward around the slow walker!',
    flow: 'Heat Rise (T − T0) -> Differential Expansion -> Helix Rotates Spindle -> Direct Dial Reading',
    revise30s: [
      'Metals: Brass or Ni-Cr steel + Invar; calibrate at 0 °C & 100 °C.',
      'Sensitivity rises with Δα, strip length, and thinner gauge t.',
      'Uses: thermostats, irons, ovens, circuit breakers, process dials.'
    ]
  },
  flashcards: [
    { front: 'State the bimetallic curvature equation and which way the strip bends on heating.', back: 'r ≈ 2t / [3(αh − αl)(T − T0)]. When heated, the strip always bends toward the lower-expansion metal (Invar).' },
    { front: 'Why are industrial bimetallic thermometers shaped into a helix rather than a straight cantilever?', back: 'A long strip wound into a helix fits inside a small protecting stem and produces large direct angular rotation of the pointer without noisy/frictional gears.' },
    { front: 'How can you maximize sensitivity and what metal requirements apply to bimetallic strips?', back: 'Maximize (αh − αl), increase strip length, and reduce thickness t. Metals need solid bonding, matched strength, and cyclic thermal stability.' }
  ],
  quiz: [
    {
      q: 'In a brass-and-Invar bimetallic strip, which direction does the strip curl as temperature rises above T0?',
      options: ['Toward the brass side', 'Toward the low-α Invar side', 'Stays completely straight', 'Only elongates axially without bending'],
      answer: 1,
      explain: 'Because brass expands more than Invar, the brass side becomes longer (outer arc) and bends toward Invar.'
    },
    {
      q: 'Which design change INCREASES deflection sensitivity (smaller curvature radius r) in a bimetallic strip?',
      options: ['Thicker strip t and smaller (αh − αl)', 'Thinner strip t, longer length, and larger (αh − αl)', 'Two metals with equal α', 'Replacing helix with a solid cast block'],
      answer: 1,
      explain: 'r ∝ t / (αh − αl), so thinner thickness and larger α difference give sharper bending and higher sensitivity.'
    }
  ],
  selfTest: [
    { q: 'Explain principle, common metals, metal requirements, and formula r ≈ 2t/[3(αh−αl)(T−T0)].', a: 'Bonded metals with unequal α bend toward low-α Invar when heated. High-α brass/Ni-Cr steel paired with Invar needs strong bonding, matched strength, and stability. Smaller r means sharper bend.' },
    { q: 'Explain helical stem thermometer construction, why a helix is preferred, and sensitivity factors.', a: 'A helical strip inside a stem rotates a spindle directly without gears. Larger Δα, longer coil, and thinner strip boost sensitivity.' },
    { q: 'Give calibration steps plus advantages, limitations, and 5 applications of bimetallic thermometers.', a: 'Calibrate in ice & steam baths adjusting pointer. Merits: rugged, cheap, direct, no power. Limits: lower accuracy, slow, permanent set, <=500 °C. Uses: thermostats, irons, ovens, breakers, dials.' }
  ],
  commonMistakes: [
    'Drawing the heated strip bending toward brass instead of low-expansion Invar.',
    'Writing r directly proportional to (αh − αl) instead of inversely proportional.',
    'Omitting industrial helical/spiral construction and direct-spindle explanation.'
  ]
});
