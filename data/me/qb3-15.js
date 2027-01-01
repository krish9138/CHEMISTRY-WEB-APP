window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q15',
  unit: 'QB-3',
  code: 'QB3-Q15',
  marks: 8,
  title: 'Capacitance Liquid Level Measurement (Insulating & Conducting Media)',
  keywords: 'Capacitance level concentric C = 2 pi eps0 epsr L / ln(D/d) bare probe non-conducting dielectric PTFE coated conducting plate area AC bridge reference probe calibration',
  diagrams: [
    {
      title: 'Capacitance Level Probes (Bare vs PTFE-Coated) & AC Capacitance Bridge',
      caption: 'Fig. 3.15: Dual tank setup contrasting (a) Bare rod probe for non-conducting dielectrics and (b) PTFE-coated probe for conducting liquids wired to AC bridge & level indicator',
      drawSteps: [
        'Draw Tank (a) on left-center: Metal wall electrode (dia D) with top insulating bushing, Bare vertical metal probe (dia d), and non-conducting liquid acting as dielectric up to level h.',
        'Draw Tank (b) on center: Metal wall/reference with PTFE insulated sleeve probe inside conducting liquid (liquid acts as outer cylindrical plate of varying area).',
        'Draw the AC Excitation Source + Capacitance Bridge + Level Indicator circuit above/right connected to the probes and include the bottom reference compensation note.',
        'Add both C = 2πε0εrL/ln(D/d) and level-dependent equations, plus 9+ non-overlapping labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb315-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">CAPACITANCE LEVEL MEASUREMENT (BARE &amp; PTFE-COATED PROBES)</text>

        <!-- Step 1: Tank (a) Bare Probe (Non-Conducting Dielectric Liquid) -->
        <g data-step="1">
          <rect x="176" y="138" width="186" height="232" rx="10" fill="#f8fafc" stroke="#0284C7" stroke-width="1.8"/>
          <text x="269" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">(a) Non-Conducting</text>

          <!-- Outer Grounded Metal Tank Wall Electrode (Dia D) -->
          <rect x="206" y="180" width="126" height="164" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
          <!-- Liquid (dielectric epsL) up to height h -->
          <rect x="209" y="246" width="120" height="96" fill="#fef3c7" fill-opacity="0.72"/>
          <line x1="209" y1="246" x2="329" y2="246" stroke="#b45309" stroke-width="2"/>
          <!-- Insulating Mount Bushing -->
          <rect x="255" y="172" width="28" height="16" rx="3" fill="#475569" stroke="#0f172a"/>
          <!-- Bare Metal Rod Probe (Dia d) -->
          <rect x="264" y="150" width="10" height="182" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Liquid h arrow -->
          <line x1="224" y1="248" x2="224" y2="340" stroke="#b45309" stroke-width="2" marker-start="url(#qb315-arr)" marker-end="url(#qb315-arr)"/>
          <text x="234" y="302" font-size="11.5" font-weight="700" fill="#b45309">h</text>
          <text x="269" y="360" text-anchor="middle" font-size="10" font-weight="700">Bare Rod = Dielectric &epsilon;L</text>
        </g>

        <!-- Step 2: Tank (b) PTFE-Coated Probe (Conducting Liquid) -->
        <g data-step="2">
          <rect x="378" y="138" width="186" height="232" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="471" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">(b) Conducting Liquid</text>

          <!-- Metal Tank Wall -->
          <rect x="408" y="180" width="126" height="164" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
          <!-- Conducting Liquid acts as 2nd Capacitor Plate -->
          <rect x="411" y="236" width="120" height="106" fill="#ccfbf1" fill-opacity="0.82"/>
          <line x1="411" y1="236" x2="531" y2="236" stroke="#0F766E" stroke-width="2"/>
          <!-- Insulator Mount -->
          <rect x="457" y="172" width="28" height="16" rx="3" fill="#475569" stroke="#0f172a"/>
          <!-- PTFE Coating Sleeve around Rod -->
          <rect x="462" y="188" width="18" height="148" rx="4" fill="#ffffff" stroke="#0284C7" stroke-width="2.2"/>
          <rect x="466" y="150" width="10" height="182" fill="#d97706" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Liquid h arrow -->
          <line x1="426" y1="238" x2="426" y2="340" stroke="#0F766E" stroke-width="2" marker-start="url(#qb315-arr)" marker-end="url(#qb315-arr)"/>
          <text x="436" y="294" font-size="11.5" font-weight="700" fill="#0F766E">h</text>
          <text x="471" y="360" text-anchor="middle" font-size="10" font-weight="700" fill="#0284C7">PTFE Coat = Dielectric</text>
        </g>

        <!-- Step 3: AC Capacitance Bridge, Excitation & Readout Indicator (Right Panel + Wiring) -->
        <g data-step="3">
          <rect x="582" y="64" width="296" height="306" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="730" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">AC Capacitance Bridge &amp; Readout</text>

          <!-- Connections from probe tops and grounded walls -->
          <polyline points="269,150 269,96 632,96 632,146" fill="none" stroke="#d97706" stroke-width="2"/>
          <polyline points="471,150 471,110 632,110" fill="none" stroke="#0F766E" stroke-width="2"/>
          <!-- Ground symbol on tank walls -->
          <polyline points="332,332 344,332 344,352" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="534,332 546,332 546,352" fill="none" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Diamond AC Bridge -->
          <polygon points="730,114 786,166 730,218 674,166" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="674" y1="166" x2="786" y2="166" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Indicator in Bridge Middle -->
          <circle cx="730" cy="166" r="15" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <text x="730" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">Ind</text>

          <!-- AC Oscillator Symbol bottom -->
          <circle cx="730" cy="258" r="18" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <path d="M 720 258 Q 725 248 730 258 T 740 258" fill="none" stroke="#d97706" stroke-width="2"/>
          <line x1="730" y1="218" x2="730" y2="240" stroke="#0f172a" stroke-width="1.8"/>
          <text x="784" y="262" font-size="10.5" font-weight="700" fill="#b45309">AC Source</text>

          <!-- Compensation & Calibration Notes -->
          <text x="598" y="298" font-size="10.5" font-weight="700" fill="#0F766E">Design &amp; Calibration:</text>
          <text x="598" y="316" font-size="10">&bull; Reference probe at bottom corrects &epsilon;r drift</text>
          <text x="598" y="332" font-size="10">&bull; Calibrate: Zero (Empty) &amp; Span (Full)</text>
          <text x="598" y="348" font-size="10">&bull; Rigid rod or flexible cable (silos)</text>
        </g>

        <!-- Step 4: Bottom Capacitance Equations Box -->
        <g data-step="4">
          <rect x="176" y="384" width="702" height="142" rx="10" fill="#fef3c7" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>
          <text x="527" y="408" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Concentric Cylinder Capacitance Equations</text>
          <text x="527" y="434" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Basic Parallel: C = &epsilon;0&middot;&epsilon;r&middot;A/d &nbsp;|&nbsp; Concentric: C = 2&pi;&epsilon;0&epsilon;r&middot;L / ln(D/d)</text>
          <text x="527" y="460" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">With Liquid Height h: &nbsp; C = 2&pi;&epsilon;0 [&epsilon;L&middot;h + &epsilon;g(L &minus; h)] / ln(D/d) &nbsp; (Linear in h)</text>
          <text x="527" y="486" text-anchor="middle" font-size="10.8" fill="#475569">Merits: Zero moving parts, high P/T, liquids &amp; dry powders | Limits: &epsilon;/T shift, probe coating buildup, material-specific calibration</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="166" y1="84" x2="269" y2="150" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="88" text-anchor="middle" fill="#b45309">Bare Rod Probe (Dia d)</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="138" x2="255" y2="178" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="142" text-anchor="middle">Top Insulator Bushing</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="194" x2="206" y2="210" stroke="#0f172a" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="198" text-anchor="middle">Wall Electrode (Dia D)</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="252" x2="224" y2="286" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="240" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="256" text-anchor="middle" fill="#b45309">Liquid Level h (&epsilon;L)</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="312" x2="462" y2="256" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="300" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="316" text-anchor="middle" fill="#0284C7">PTFE Coated Probe</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="370" x2="674" y2="166" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="358" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="374" text-anchor="middle" fill="#0F766E">AC Capacitance Bridge</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="428" x2="712" y2="258" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="416" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="432" text-anchor="middle" fill="#b45309">AC Excitation Source</text>
          </g>
          <g class="svg-label-item">
            <line x1="166" y1="486" x2="715" y2="166" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="474" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="490" text-anchor="middle" fill="#0F766E">Indicator &amp; Ref Comp.</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: CAPACITANCE LEVEL (BARE &amp; COATED PROBES)</text>
        <rect x="85" y="130" width="160" height="220" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="87" y="230" width="156" height="118" fill="#fef3c7"/>
        <rect x="160" y="100" width="10" height="230" fill="#d97706" stroke="#0f172a"/>
        <text x="165" y="376" text-anchor="middle" font-weight="700">Bare (Non-Conducting)</text>
        <rect x="315" y="130" width="160" height="220" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="317" y="220" width="156" height="128" fill="#ccfbf1"/>
        <rect x="386" y="130" width="18" height="205" fill="#ffffff" stroke="#0284C7" stroke-width="2"/>
        <rect x="390" y="100" width="10" height="230" fill="#d97706" stroke="#0f172a"/>
        <text x="395" y="376" text-anchor="middle" font-weight="700">PTFE Coated (Conducting)</text>
        <polygon points="680,120 740,180 680,240 620,180" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="680" cy="180" r="14" fill="#ffffff" stroke="#0f172a"/><text x="680" y="185" text-anchor="middle" font-weight="700">Ind</text>
        <circle cx="680" cy="280" r="18" fill="none" stroke="#0f172a" stroke-width="2"/><text x="680" y="285" text-anchor="middle" font-weight="700">AC</text>
        <line x1="680" y1="240" x2="680" y2="262" stroke="#0f172a" stroke-width="2"/>
        <text x="450" y="450" text-anchor="middle" font-size="14" font-weight="700">C = 2&pi;&epsilon;0[&epsilon;L&middot;h + &epsilon;g(L &minus; h)] / ln(D/d) | Zero Empty, Span Full | Ref Probe</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Capacitance Principle & Concentric Cylinder Equations',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Total electrical capacitance between an insulated sensing probe and the grounded metal tank wall (or reference electrode) increases linearly with liquid height <em>h</em> because replacing gas/air with fluid changes the effective dielectric permittivity or effective plate area (<em>C = &epsilon;<sub>0</sub>&epsilon;<sub>r</sub>&middot;A/d</em>).
        </div>
        <div class="me-eq">
          Parallel-Plate Basis: &nbsp; C = <span class="me-frac"><span class="me-num">&epsilon;<sub>0</sub> &epsilon;<sub>r</sub> A</span><span class="me-den">d</span></span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          Concentric Cylinders: &nbsp; C = <span class="me-frac"><span class="me-num">2 &pi; &epsilon;<sub>0</sub> &epsilon;<sub>r</sub> L</span><span class="me-den">ln(D/d)</span></span><br>
          Partially Filled Tank (Level <em>h</em>): &nbsp;
          <strong>C = <span class="me-frac"><span class="me-num">2 &pi; &epsilon;<sub>0</sub> [ &epsilon;<sub>L</sub> &middot; h + &epsilon;<sub>g</sub> (L &minus; h) ]</span><span class="me-den">ln(D / d)</span></span></strong> &nbsp;&nbsp;(strictly linear in <em>h</em>!)
        </div>
      `
    },
    {
      heading: '2. Bare vs. PTFE-Coated Probes, Bridge Readout & Calibration',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Non-Conducting Liquids (Oils, Solvents, Dry Powders):</strong> Use a <strong>bare stainless probe</strong>; the liquid itself acts as the variable dielectric medium (&epsilon;<sub>L</sub> &gt; &epsilon;<sub>g</sub>).</li>
          <li><strong>Conducting Liquids (Water, Acids, Aqueous Solutions):</strong> Use a probe completely <strong>coated with PTFE (Teflon)</strong>; here the thin PTFE sheath acts as the fixed dielectric while the conducting liquid serves as the second capacitor plate whose wet area grows with <em>h</em>.</li>
          <li><strong>Probe Design &amp; Bridge:</strong> Rigid rod (or flexible tension cable in tall silos) electrically isolated from mounting nozzle by a ceramic/PTFE insulator, driven by a high-frequency <strong>AC capacitance bridge</strong> or oscillator into a level indicator.</li>
          <li><strong>Compensation &amp; Calibration:</strong> A short submerged <strong>reference (compensation) probe</strong> near the tank bottom corrects continuously for dielectric constant changes. Calibrate <strong>zero</strong> with an empty tank and <strong>span</strong> with a full tank.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Zero moving parts inside the tank, withstands extreme pressures and temperatures, fast linear output, and works cleanly for liquids, slurries, and dry bulk solids/powders.</div>
        <div class="block-lim"><strong>Limitations:</strong> Sensitive to dielectric constant (&epsilon;<sub>r</sub>) and temperature changes unless compensated, viscous film coating buildup on the probe creates false high readings, and needs re-calibration for each different stored material.</div>
        <p><strong>Applications:</strong> Chemical storage vessels, hygienic food/beverage tanks, aircraft hydrocarbon fuel gauging, and grain/powder silos.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Probe Rule:</strong> Bare probe = non-conducting liquid (dielectric); PTFE-coated = conducting liquid (2nd plate).',
      '<strong>Readout:</strong> AC capacitance bridge / oscillator wired to rigid rod or flexible silo cable.',
      '<strong>Compensation & Cal:</strong> Bottom reference probe compensates εr change; set Zero empty & Span full.'
    ],
    equations: 'C = ε0εrA/d | C = 2πε0[εL·h + εg(L−h)] / ln(D/d) (Linear in h)',
    bullets: [
      'No moving parts, high P/T, handles liquids & dry powders (silos).',
      'Sensitive to dielectric/temp drift & sticky buildup; calibrate per material.'
    ]
  },
  memory: {
    mnemonic: 'Bare for insulating, coated for conducting.',
    expansion: [
      'Bare metal probe works for insulating liquids (oil/solvents) because liquid itself is the dielectric',
      'PTFE-coated probe works for conducting liquids (water/acids) so liquid becomes the outer capacitor plate without shorting',
      'C = 2πε0[εL·h + εg(L−h)]/ln(D/d) feeds an AC bridge; zero when empty, span when full'
    ],
    story: 'Think of electrical wires in water: bare copper in transformer oil works fine (no short), whereas dipping bare probe in salt water shorts it out—so wrap it in PTFE insulation!',
    flow: 'Level h -> Bare (εL) / PTFE (Plate Area) -> ΔC Linear in h -> AC Bridge -> Indicator',
    revise30s: [
      'Bottom reference probe adjusts automatically for dielectric drift.',
      'Zero = empty tank calibration; Span = full tank calibration.',
      'Uses: chemicals, food, aviation fuel gauges, dry silos.'
    ]
  },
  flashcards: [
    { front: 'State the level-dependent concentric capacitance formula and its linear behaviour.', back: 'C = 2πε0[εL·h + εg(L − h)] / ln(D/d). Since εL > εg for fixed geometry, capacitance C rises strictly linearly with height h.' },
    { front: 'When do you choose a bare probe vs a PTFE-coated probe in capacitance level measurement?', back: 'Use a bare probe for non-conducting liquids (oil, fuels) acting as dielectric; use a PTFE-coated probe for conducting liquids (water, acids) where coating is dielectric and liquid acts as the outer plate.' },
    { front: 'How are dielectric drift and empty/full calibration handled?', back: 'A bottom submerged reference compensation probe corrects dielectric shifts automatically; zero is set with an empty tank and span with a full tank.' }
  ],
  quiz: [
    {
      q: 'Why MUST a capacitance level probe be insulated with PTFE when measuring aqueous acid or water levels?',
      options: ['Water would dissolve aluminium plates', 'Conducting liquid would short-circuit a bare probe to the tank wall; PTFE acts as the dielectric layer', 'Bare probes only work above 2000 °C', 'PTFE decreases dielectric breakdown in empty tanks'],
      answer: 1,
      explain: 'In conducting media, the liquid acts as the second capacitor plate while the PTFE jacket serves as the dielectric barrier.'
    },
    {
      q: 'In C = 2πε0[εL·h + εg(L − h)]/ln(D/d), how is zero/span calibration performed in practice?',
      options: ['Spin the rotor at 1000 rpm', 'Set zero with an empty tank and span with a full tank', 'Immerse in melting ice at 0 °C', 'Blow air bubbles at 15 kPa'],
      answer: 1,
      explain: 'Zero calibration sets the dry capacitance output at h = 0, and span sets full-scale capacitance at h = L.'
    }
  ],
  selfTest: [
    { q: 'Derive/state concentric cylinder capacitance with level h and explain bare vs PTFE-coated probes.', a: 'C = 2πε0[εL·h+εg(L−h)]/ln(D/d). Bare handles insulating liquids (liquid = dielectric); PTFE-coated handles conducting liquids (PTFE = dielectric, liquid = 2nd plate).' },
    { q: 'Explain AC bridge circuit, probe types, reference compensation probe, and calibration.', a: 'AC bridge/oscillator measures C on rigid rod or cable probe insulated from mounting. Bottom reference probe corrects εr drift; calibrate zero empty & span full.' },
    { q: 'Give advantages, limitations, and 4 applications of capacitance level measurement.', a: 'Merits: no moving parts, high P/T, liquids & powders. Limits: εr/T drift, buildup, re-calibrate per material. Uses: chemicals, food, fuels, silos.' }
  ],
  commonMistakes: [
    'Writing a bare probe for conducting water/acid tanks instead of a PTFE-coated probe.',
    'Omitting ln(D/d) in the concentric cylinder capacitance denominator.',
    'Forgetting the bottom compensation reference probe or AC bridge excitation.'
  ]
});
