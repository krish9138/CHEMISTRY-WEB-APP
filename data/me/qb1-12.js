window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q12',
  unit: 'QB-1',
  code: 'QB1-Q12',
  marks: 8,
  title: 'Knudsen and Ionization Vacuum Gauges',
  keywords: 'Knudsen molecular momentum heated plates T1 vanes T suspension mirror lamp scale mean free path ionization filament grid collector Penning Bayard-Alpert McLeod',
  diagrams: [
    {
      title: 'Knudsen Radiometer Gauge & Hot-Cathode Ionization Gauge',
      caption: 'Fig. 1.12: Ultra-high vacuum gauges: (left) Knudsen molecular momentum vane-mirror gauge; (right) Hot-cathode triode ionization gauge with filament, grid, collector, and supplies',
      drawSteps: [
        'Draw Panel (a) Knudsen Gauge inside a vacuum enclosure: heated plates at T1, movable vanes at gas temperature T, torsion suspension wire, mirror, lamp, and scale.',
        'Draw Panel (b) Ionization Gauge glass envelope with bottom Vacuum Port.',
        'Inside the envelope add the heated Filament cathode, positive Grid helix (+), and negative Plate / Collector (-).',
        'Wire DC excitation supplies, electron-current ammeter Ie, and positive ion-current microammeter Ip.',
        'Label all 12+ components cleanly without overlapping.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb112-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb112-heat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#dc2626" stroke-width="1.4"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">LOW-PRESSURE VACUUM GAUGES: KNUDSEN vs. IONIZATION</text>
        <line x1="450" y1="48" x2="450" y2="532" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Left: Knudsen Gauge -->
        <text x="225" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(a) Knudsen Gauge (Molecular Momentum)</text>
        <g data-step="1">
          <!-- Enclosure -->
          <rect x="64" y="88" width="268" height="316" rx="16" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="176" y="404" width="44" height="44" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="198" y1="412" x2="198" y2="444" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb112-arr)"/>
          <!-- Torsion Suspension & Mirror -->
          <line x1="198" y1="88" x2="198" y2="330" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="184" y="138" width="28" height="10" fill="#0284C7" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Heated Plates (T1) -->
          <rect x="100" y="218" width="26" height="118" fill="url(#qb112-heat)" stroke="#dc2626" stroke-width="2"/>
          <rect x="270" y="218" width="26" height="118" fill="url(#qb112-heat)" stroke="#dc2626" stroke-width="2"/>
          <!-- Movable Vanes (T) -->
          <rect x="148" y="232" width="12" height="90" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <rect x="236" y="232" width="12" height="90" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <line x1="148" y1="277" x2="248" y2="277" stroke="#0f172a" stroke-width="2.6"/>
          <!-- Momentum Arrows -->
          <line x1="126" y1="252" x2="146" y2="252" stroke="#dc2626" stroke-width="2" marker-end="url(#qb112-arr)"/>
          <line x1="270" y1="302" x2="250" y2="302" stroke="#dc2626" stroke-width="2" marker-end="url(#qb112-arr)"/>
          <!-- Lamp & Scale -->
          <circle cx="386" cy="112" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <line x1="372" y1="115" x2="212" y2="142" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,2"/>
          <line x1="212" y1="144" x2="366" y2="178" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,2"/>
          <rect x="366" y="156" width="14" height="58" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <!-- Right: Ionization Gauge -->
        <text x="675" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(b) Hot-Cathode Ionization Gauge</text>
        <g data-step="2">
          <!-- Glass Envelope -->
          <rect x="520" y="96" width="236" height="248" rx="48" fill="#f0fdfa" fill-opacity="0.45" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Vacuum port -->
          <rect x="616" y="344" width="44" height="46" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="638" y1="350" x2="638" y2="384" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb112-arr)"/>
        </g>

        <g data-step="3">
          <!-- Filament (-), Helical Grid (+), Collector Plate (-) -->
          <path d="M 578 164 L 592 178 L 578 192 L 592 206 L 578 220 L 592 234 L 578 248" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <!-- Grid dashes / circles -->
          <circle cx="638" cy="156" r="4" fill="#0F766E"/><circle cx="638" cy="182" r="4" fill="#0F766E"/>
          <circle cx="638" cy="208" r="4" fill="#0F766E"/><circle cx="638" cy="234" r="4" fill="#0F766E"/>
          <circle cx="638" cy="260" r="4" fill="#0F766E"/>
          <line x1="638" y1="156" x2="638" y2="288" stroke="#0F766E" stroke-width="1.4" stroke-dasharray="4,3"/>
          <!-- Plate Collector -->
          <rect x="694" y="150" width="12" height="114" fill="#0284C7" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <g data-step="4">
          <!-- External Supplies & Ie / Ip Meters -->
          <!-- Filament heater + grid + supply -->
          <polyline points="578,248 578,424 638,424 638,396" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="638,288 638,424 720,424" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Ammeter Ie (grid electron current) -->
          <circle cx="668" cy="424" r="18" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <text x="668" y="429" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Ie</text>
          <!-- Collector circuit + Ip meter -->
          <polyline points="700,264 700,320 806,320 806,424 756,424" fill="none" stroke="#0284C7" stroke-width="2"/>
          <circle cx="806" cy="366" r="18" fill="#ffffff" stroke="#0284C7" stroke-width="2"/>
          <text x="806" y="371" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284C7">Ip</text>

          <text x="225" y="492" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">P = 2F / [A(&radic;(T1/T)&minus;1)] &asymp; 4FT/(A&Delta;T)</text>
          <text x="675" y="492" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">P = Ip / (S·Ie) &nbsp;|&nbsp; Range: 10<sup>&minus;8</sup> to 10<sup>&minus;3</sup> torr</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="128" y="96" width="144" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="200" y="111" text-anchor="middle">Torsion Suspension</text>
          </g>
          <g class="svg-label-item">
            <line x1="184" y1="143" x2="112" y2="143" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="68" y="130" width="54" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="95" y="145" text-anchor="middle" fill="#0284C7">Mirror</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="348" y="72" width="90" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="393" y="87" text-anchor="middle" fill="#b45309">Lamp Source</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="352" y="218" width="84" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="394" y="233" text-anchor="middle">Light Scale</text>
          </g>
          <g class="svg-label-item">
            <line x1="100" y1="278" x2="48" y2="278" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="260" width="52" height="32" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="34" y="274" text-anchor="middle" fill="#dc2626">Heater</text>
            <text x="34" y="288" text-anchor="middle" fill="#dc2626">(T1)</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="232" x2="148" y2="188" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="108" y="168" width="92" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="154" y="183" text-anchor="middle">Vanes (T)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="128" y="452" width="142" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="199" y="467" text-anchor="middle" fill="#0F766E">Vacuum System</text>
          </g>
          <g class="svg-label-item">
            <line x1="578" y1="164" x2="540" y2="132" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="466" y="108" width="102" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="517" y="123" text-anchor="middle" fill="#dc2626">Hot Filament</text>
          </g>
          <g class="svg-label-item">
            <line x1="638" y1="152" x2="638" y2="122" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="590" y="102" width="96" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="638" y="117" text-anchor="middle" fill="#0F766E">Grid (+ve)</text>
          </g>
          <g class="svg-label-item">
            <line x1="706" y1="175" x2="778" y2="162" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="774" y="146" width="104" height="32" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="826" y="160" text-anchor="middle" fill="#0284C7">Collector Plate</text>
            <text x="826" y="174" text-anchor="middle" fill="#0284C7">(&minus;ve)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="760" y="218" width="118" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="819" y="234" text-anchor="middle">Glass Envelope</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="568" y="452" width="144" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="640" y="467" text-anchor="middle">Supplies &amp; Meters</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: KNUDSEN &amp; IONIZATION GAUGES</text>
        <line x1="450" y1="55" x2="450" y2="515" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,3"/>
        <text x="225" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">Knudsen Gauge</text>
        <rect x="80" y="110" width="240" height="270" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="200" y1="110" x2="200" y2="310" stroke="#0f172a" stroke-width="2"/>
        <rect x="110" y="210" width="20" height="90" fill="none" stroke="#dc2626" stroke-width="2"/><rect x="270" y="210" width="20" height="90" fill="none" stroke="#dc2626" stroke-width="2"/>
        <line x1="150" y1="220" x2="150" y2="290" stroke="#0f172a" stroke-width="3"/><line x1="250" y1="220" x2="250" y2="290" stroke="#0f172a" stroke-width="3"/>
        <line x1="150" y1="255" x2="250" y2="255" stroke="#0f172a" stroke-width="2"/>
        <text x="225" y="425" text-anchor="middle" font-size="12" font-weight="700">Mirror + Lamp + Scale | P &asymp; 4FT/(A&Delta;T)</text>
        <text x="675" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">Ionization Gauge</text>
        <rect x="550" y="110" width="220" height="230" rx="30" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M 595 160 L 608 180 L 595 200 L 608 220" fill="none" stroke="#dc2626" stroke-width="2.4"/>
        <line x1="655" y1="150" x2="655" y2="250" stroke="#0F766E" stroke-width="2.2" stroke-dasharray="4,3"/>
        <rect x="715" y="150" width="10" height="100" fill="#0284C7" stroke="#0f172a"/>
        <text x="675" y="385" text-anchor="middle" font-size="12">Filament | Grid (+) | Collector (&minus;) + Ie, Ip Meters</text>
        <text x="675" y="425" text-anchor="middle" font-size="12" font-weight="700">P = Ip / (S·Ie)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Why Special Vacuum Gauges & Knudsen Gauge',
      icon: '&#128218;',
      html: `
        <p><strong>Need for Special Gauges:</strong> At very high vacuum, the mechanical pressure force on a diaphragm becomes too tiny to measure reliably, so physical phenomena acting at the molecular level (momentum transfer or gas ionisation) must be used.</p>
        <h4>Knudsen Gauge (Molecular Momentum Transfer)</h4>
        <div class="block-def">
          <strong>Principle:</strong> In a rarefied gas (gap &lt; mean free path), gas molecules rebounding from hotter fixed plates carry greater momentum than cooler molecules on the opposite side, exerting a net radiometric force on nearby suspended vanes.
        </div>
        <p><strong>Construction &amp; Working:</strong> Heated stationary plates at temperature <strong>T<sub>1</sub></strong> face lightweight movable vanes at gas temperature <strong>T</strong> carried on a fine torsion suspension carrying a mirror. Differential molecular impact twists the suspension, deflecting a lamp-and-scale spot. The Knudsen gauge can act as an <strong>absolute instrument</strong> in its operating range.</p>
        <div class="me-eq">
          <span class="me-frac"><span class="me-num">F</span><span class="me-den">A</span></span> =
          <span class="me-frac"><span class="me-num">P</span><span class="me-den">2</span></span>
          (&radic;(T<sub>1</sub>/T) &minus; 1)
          &nbsp;&rArr;&nbsp;
          <strong>P = <span class="me-frac"><span class="me-num">2 F</span><span class="me-den">A(&radic;(T<sub>1</sub>/T) &minus; 1)</span></span></strong>
          &nbsp;|&nbsp; For small &Delta;T: <strong>P &asymp; <span class="me-frac"><span class="me-num">4 F T</span><span class="me-den">A&middot;&Delta;T</span></span></strong>
        </div>
      `
    },
    {
      heading: '2. Ionization Gauge (Principle, Variants & Calibration)',
      icon: '&#9889;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Thermionic electrons emitted from a hot filament accelerate toward a positive grid and collide with neutral gas molecules, ionising them; the collected positive ion current is directly proportional to gas molecular density (pressure).
        </div>
        <p><strong>Construction &amp; Working:</strong> A triode-like glass envelope sealed to the vacuum port houses a heated <strong>filament</strong> cathode, positive helical <strong>grid</strong> (+), and negative <strong>collector plate</strong> (&minus;). Keeping electron emission current <em>I<sub>e</sub></em> steady, the small ion current <em>I<sub>p</sub></em> collected at the negative plate indicates pressure:</p>
        <div class="me-eq">
          <strong>P = <span class="me-frac"><span class="me-num">I<sub>p</sub></span><span class="me-den">S &middot; I<sub>e</sub></span></span></strong> &nbsp;&nbsp;(where <em>I<sub>p</sub></em> = ion current, <em>I<sub>e</sub></em> = electron current, <em>S</em> = gauge sensitivity)
        </div>
        <ul>
          <li><strong>Types:</strong> <em>Hot-cathode</em> (thermionic emission) and <em>Cold-cathode (Penning)</em> discharge gauges. In the <strong>Bayard-Alpert</strong> design, a thin wire collector placed inside the grid minimises X-ray photocurrent to measure much lower pressures.</li>
          <li><strong>Calibration:</strong> Ionization gauges are calibrated against a <strong>McLeod gauge</strong> or reference standard specifically for the gas species present.</li>
        </ul>
      `
    },
    {
      heading: '3. Comparison Table & Engineering Applications',
      icon: '&#128202;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Point</th><th>Knudsen Gauge</th><th>Ionization Gauge</th></tr>
            <tr><td><strong>Principle</strong></td><td>Molecular momentum transfer</td><td>Gas ionisation by electrons</td></tr>
            <tr><td><strong>Typical Range</strong></td><td>10<sup>&minus;6</sup> to 10<sup>&minus;2</sup> torr</td><td>10<sup>&minus;8</sup> to 10<sup>&minus;3</sup> torr</td></tr>
            <tr><td><strong>Gas Dependence</strong></td><td>Nearly independent of gas species</td><td>Depends on gas species (calibration needed)</td></tr>
            <tr><td><strong>Output</strong></td><td>Mechanical / optical deflection</td><td>Electrical current signal</td></tr>
            <tr><td><strong>Response</strong></td><td>Slower, delicate suspension</td><td>Fast response, remote readout</td></tr>
            <tr><td><strong>Drawback</strong></td><td>Very sensitive to vibration</td><td>Hot filament burns out at high pressure; outgassing</td></tr>
          </table>
        </div>
        <p><strong>Applications:</strong> Thin-film vacuum coating chambers, electron/X-ray tube manufacture, space simulation chambers, and high-vacuum research laboratories.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Knudsen:</strong> Molecular momentum (10<sup>&minus;6</sup> to 10<sup>&minus;2</sup> torr), gas-independent, absolute, vibration-sensitive.',
      '<strong>Ionization:</strong> Gas ionisation (10<sup>&minus;8</sup> to 10<sup>&minus;3</sup> torr), gas-dependent, fast electrical output.',
      '<strong>Variants:</strong> Hot cathode, Cold cathode (Penning), Bayard-Alpert (thin collector wire inside grid).'
    ],
    equations: 'Knudsen: P = 2F / [A(√(T1/T) - 1)] ≈ 4FT/(AΔT) | Ionization: P = Ip / (S·Ie)',
    bullets: [
      'Knudsen valid when vane-heater gap < mean free path.',
      'Ionization filament burns out if exposed to high pressure; calibrate against McLeod gauge.'
    ]
  },
  memory: {
    mnemonic: 'Knudsen Kicks (momentum); Ion gauge counts Ions.',
    expansion: [
      'Knudsen Kicks — Hot plates kick gas molecules harder against vanes (gas-independent)',
      'Ion gauge counts Ions — Hot electrons knock electrons off gas atoms; collector counts Ip'
    ],
    story: 'Knudsen is a Ping-Pong table between hot and cold walls where molecules bounce off vanes; Ionization is a shooting gallery where beam bullets knock ions into a negative bucket!',
    flow: 'Ultra-High Vacuum -> Too small for diaphragms -> Knudsen (10⁻⁶–10⁻²) or Ionization (10⁻⁸–10⁻³)',
    revise30s: [
      'Knudsen ≈ 4FT/(AΔT) for small ΔT; Ion = Ip/(S·Ie).',
      'Bayard-Alpert places thin collector inside grid for deeper vacuum.',
      'Penning = cold cathode variant.'
    ]
  },
  flashcards: [
    { front: 'State the condition and approximate small-ΔT formula for a Knudsen gauge.', back: 'Valid when heater-to-vane gap < mean free path; P ≈ 4FT / (A·ΔT).' },
    { front: 'Why does the Bayard-Alpert ionization gauge place a thin collector wire inside the grid?', back: 'To minimise soft X-ray photocurrent limit so much lower pressures (~10⁻⁸ torr and below) can be measured.' },
    { front: 'Compare typical pressure ranges and gas dependence of Knudsen vs. Ionization gauges.', back: 'Knudsen: 10⁻⁶ to 10⁻² torr (nearly gas-independent). Ionization: 10⁻⁸ to 10⁻³ torr (depends on gas type).' }
  ],
  quiz: [
    {
      q: 'What major failure happens if a hot-cathode ionization gauge is switched on at too high a gas pressure?',
      options: ['Mercury freezes', 'The hot filament burns out / oxidises', 'Mirror drops off', 'Bellows bursts'],
      answer: 1,
      explain: 'Operating the incandescent filament at elevated pressure rapidly oxidises and burns out the filament.'
    },
    {
      q: 'Which vacuum gauge acts nearly independently of gas composition using molecular momentum transfer?',
      options: ['Pirani gauge', 'Ionization gauge', 'Knudsen gauge', 'Bourdon gauge'],
      answer: 2,
      explain: 'Knudsen momentum force depends on temperature ratio and pressure, making it nearly independent of gas type.'
    }
  ],
  selfTest: [
    { q: 'Write the governing equations for Knudsen and Ionization gauges.', a: 'Knudsen: P = 2F/[A(√(T1/T) - 1)] ≈ 4FT/(AΔT). Ionization: P = Ip/(S·Ie).' },
    { q: 'Distinguish Penning (cold cathode) and Bayard-Alpert gauges.', a: 'Penning is a cold-cathode discharge ionization gauge (no hot filament); Bayard-Alpert is a hot-cathode form with a thin wire collector inside the grid to reach ultra-low pressures.' },
    { q: 'Compare Knudsen and Ionization gauges across 5 parameters.', a: 'Principle (momentum vs ionization), range (10^-6..10^-2 vs 10^-8..10^-3 torr), gas dependence (independent vs dependent), output (optical vs electrical), drawbacks (vibration vs burnout/outgassing).' }
  ],
  commonMistakes: [
    'Omitting √(T1/T) square root in the Knudsen formula.',
    'Confusing grid polarity (+ve) and collector plate polarity (-ve) on the ionization triode.',
    'Forgetting Bayard-Alpert and Penning variants.'
  ]
});
