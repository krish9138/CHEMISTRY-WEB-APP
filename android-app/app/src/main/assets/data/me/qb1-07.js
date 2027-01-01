window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q7',
  unit: 'QB-1',
  code: 'QB1-Q7',
  marks: 8,
  title: 'Strain Gauge and Gauge Factor Derivation',
  keywords: 'piezoresistive bonded foil constantan polyimide end loops solder tabs gauge factor 1+2nu quarter bridge dummy gauge 120 ohm 350 ohm bonding creep',
  diagrams: [
    {
      title: 'Bonded Foil Strain Gauge & Quarter-Bridge Circuit',
      caption: 'Fig. 1.7: Etched foil strain gauge cemented onto strained specimen (left) wired with dummy temperature-compensation gauge in a Wheatstone bridge (right)',
      drawSteps: [
        'Draw the specimen bar on the left with tensile strain arrows (ε = dL/L), adhesive layer, and polyimide backing.',
        'Add the metallic foil grid with narrow longitudinal strands, wide end loops, solder tabs, and lead wires.',
        'Draw the diamond Wheatstone bridge on the right with Rg (active), R2 (dummy), R3, and R4.',
        'Connect excitation supply Vs vertically and detector voltmeter Vo across the bridge output nodes.',
        'Label all 11 components cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb107-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb107-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.2"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BONDED FOIL STRAIN GAUGE &amp; QUARTER WHEATSTONE BRIDGE</text>
        <line x1="468" y1="48" x2="468" y2="532" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Left: Foil Strain Gauge -->
        <text x="234" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(a) Bonded Foil Strain Gauge Construction</text>
        <g data-step="1">
          <!-- Specimen bar -->
          <rect x="64" y="135" width="340" height="296" rx="10" fill="url(#qb107-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Strain arrows -->
          <line x1="234" y1="132" x2="234" y2="86" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb107-arr)"/>
          <line x1="234" y1="434" x2="234" y2="480" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb107-arr)"/>
          <!-- Adhesive halo + Polyimide backing -->
          <rect x="116" y="168" width="236" height="230" rx="12" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,3"/>
          <rect x="132" y="182" width="204" height="202" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        </g>

        <g data-step="2">
          <!-- Etched Foil Grid + Wide End Loops + Tabs + Leads -->
          <!-- Vertical grid lines connected by wide top/bottom blocks -->
          <rect x="158" y="200" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="194" y="200" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="230" y="200" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="266" y="200" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="176" y="330" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="212" y="330" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="248" y="330" width="24" height="10" fill="#b45309" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="162" y1="210" x2="162" y2="352" stroke="#92400e" stroke-width="3"/>
          <line x1="178" y1="210" x2="178" y2="330" stroke="#92400e" stroke-width="3"/>
          <line x1="198" y1="210" x2="198" y2="330" stroke="#92400e" stroke-width="3"/>
          <line x1="214" y1="210" x2="214" y2="330" stroke="#92400e" stroke-width="3"/>
          <line x1="234" y1="210" x2="234" y2="330" stroke="#92400e" stroke-width="3"/>
          <line x1="250" y1="210" x2="250" y2="330" stroke="#92400e" stroke-width="3"/>
          <line x1="270" y1="210" x2="270" y2="330" stroke="#92400e" stroke-width="3"/>
          <line x1="286" y1="210" x2="286" y2="352" stroke="#92400e" stroke-width="3"/>
          <!-- Solder tabs & Leads -->
          <rect x="150" y="352" width="26" height="18" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="274" y="352" width="26" height="18" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="163" y1="370" x2="163" y2="420" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="287" y1="370" x2="287" y2="420" stroke="#0f172a" stroke-width="2.4"/>
        </g>

        <!-- Right: Wheatstone Bridge -->
        <text x="684" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(b) Quarter Bridge + Dummy Compensation</text>
        <g data-step="3">
          <!-- Diamond Arms -->
          <line x1="684" y1="138" x2="554" y2="268" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="684" y1="138" x2="814" y2="268" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="554" y1="268" x2="684" y2="398" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="814" y1="268" x2="684" y2="398" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Resistor boxes on arms -->
          <rect x="596" y="184" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 623 198)"/>
          <text x="580" y="182" font-size="12" font-weight="700" fill="#b45309">Rg (Active)</text>
          <rect x="720" y="184" width="54" height="28" rx="5" fill="#ccfbf1" stroke="#0F766E" stroke-width="2" transform="rotate(45 747 198)"/>
          <text x="772" y="182" font-size="12" font-weight="700" fill="#115E59">R2 (Dummy)</text>
          <rect x="596" y="318" width="54" height="28" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" transform="rotate(45 623 332)"/>
          <text x="562" y="362" font-size="12" font-weight="700">R4 (Fixed)</text>
          <rect x="720" y="318" width="54" height="28" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" transform="rotate(-45 747 332)"/>
          <text x="760" y="362" font-size="12" font-weight="700">R3 (Fixed)</text>
        </g>

        <g data-step="4">
          <!-- Vs supply & Vo meter -->
          <line x1="684" y1="138" x2="684" y2="104" stroke="#0f172a" stroke-width="2"/>
          <line x1="684" y1="398" x2="684" y2="436" stroke="#0f172a" stroke-width="2"/>
          <polyline points="684,104 868,104 868,436 684,436" fill="none" stroke="#0f172a" stroke-width="2"/>
          <circle cx="868" cy="268" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="868" y="273" text-anchor="middle" font-size="12" font-weight="700">Vs</text>

          <line x1="554" y1="268" x2="656" y2="268" stroke="#0F766E" stroke-width="2.2"/>
          <line x1="712" y1="268" x2="814" y2="268" stroke="#0F766E" stroke-width="2.2"/>
          <circle cx="684" cy="268" r="26" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="684" y="273" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">Vo</text>
          <text x="684" y="486" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">K = 1 + 2&nu; + (d&rho;/&rho;)/&epsilon; &nbsp;|&nbsp; Vo &asymp; (Vs/4)(dR/R)</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="256" y="74" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="328" y="90" text-anchor="middle" fill="#0F766E">Strain Direction (&epsilon;)</text>
          </g>
          <g class="svg-label-item">
            <line x1="88" y1="158" x2="18" y2="112" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="12" y="88" width="96" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="60" y="104" text-anchor="middle">Specimen</text>
          </g>
          <g class="svg-label-item">
            <line x1="122" y1="228" x2="62" y2="210" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="198" width="92" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="54" y="214" text-anchor="middle">Adhesive</text>
          </g>
          <g class="svg-label-item">
            <line x1="132" y1="274" x2="54" y2="274" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="254" width="96" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="56" y="269" text-anchor="middle">Polyimide</text>
            <text x="56" y="283" text-anchor="middle">Backing</text>
          </g>
          <g class="svg-label-item">
            <line x1="288" y1="205" x2="366" y2="176" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="356" y="156" width="102" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="407" y="171" text-anchor="middle">Wide End Loops</text>
            <text x="407" y="185" text-anchor="middle" font-size="9.5">(Low Cross-Sens.)</text>
          </g>
          <g class="svg-label-item">
            <line x1="286" y1="274" x2="362" y2="274" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="356" y="254" width="104" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="408" y="269" text-anchor="middle">Constantan Foil</text>
            <text x="408" y="283" text-anchor="middle">Sensing Grid</text>
          </g>
          <g class="svg-label-item">
            <line x1="298" y1="360" x2="366" y2="352" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="358" y="338" width="96" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="406" y="354" text-anchor="middle">Solder Tabs</text>
          </g>
          <g class="svg-label-item">
            <line x1="287" y1="406" x2="356" y2="416" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="358" y="402" width="92" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="404" y="418" text-anchor="middle">Lead Wires</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="480" y="218" width="104" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="532" y="234" text-anchor="middle" fill="#0F766E">Bridge Output</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="720" y="402" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="788" y="418" text-anchor="middle">DC Supply (Vs)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: STRAIN GAUGE &amp; BRIDGE</text>
        <rect x="70" y="130" width="280" height="280" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="120" y="170" width="180" height="200" fill="none" stroke="#d97706" stroke-width="2"/>
        <path d="M 155 200 L 155 320 L 175 320 L 175 200 L 195 200 L 195 320 L 215 320 L 215 200 L 235 200 L 235 320 L 255 320 L 255 200" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="155" y1="320" x2="155" y2="395" stroke="#dc2626" stroke-width="2.2"/><line x1="255" y1="200" x2="255" y2="395" stroke="#0f172a" stroke-width="2.2"/>
        <text x="210" y="445" text-anchor="middle" font-size="12" font-weight="700">Backing + Grid + Tabs + Adhesive</text>
        <polygon points="670,120 530,260 670,400 810,260" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="530" y1="260" x2="810" y2="260" stroke="#0F766E" stroke-width="2"/>
        <circle cx="670" cy="260" r="22" fill="#ffffff" stroke="#0F766E" stroke-width="2"/><text x="670" y="265" text-anchor="middle" font-weight="700">Vo</text>
        <text x="580" y="175" font-weight="700">Rg</text><text x="745" y="175" font-weight="700">R2(Dummy)</text>
        <text x="580" y="360" font-weight="700">R4</text><text x="745" y="360" font-weight="700">R3</text>
        <text x="670" y="455" text-anchor="middle" font-size="13" font-weight="700">K = 1 + 2&nu; + (d&rho;/&rho;)/&epsilon;</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Types',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Based on the <strong>piezoresistive / strain-resistance effect</strong>—the electrical resistance of a conductor or semiconductor changes when mechanically strained.
        </div>
        <h4>Construction (Bonded Foil Strain Gauge)</h4>
        <ul>
          <li>A very thin etched metal grid (typically <strong>constantan</strong>) mounted on an insulating <strong>polyimide backing</strong>.</li>
          <li>Cemented onto the test specimen with adhesive, featuring <strong>wide end loops</strong> (to minimise transverse/cross sensitivity), <strong>solder tabs</strong>, connecting leads, and a protective cover.</li>
          <li>The long grid strands are aligned strictly along the direction of strain to be measured.</li>
        </ul>
        <p><strong>Other Gauge Types:</strong> Unbonded wire gauges, bonded wire gauges, bonded foil gauges, and semiconductor strain gauges.</p>
      `
    },
    {
      heading: '2. Gauge Factor Derivation & Bridge Output',
      icon: '&#129518;',
      html: `
        <p>Resistance of a uniform conductor of length <em>L</em>, cross-sectional area <em>A</em>, and resistivity <em>&rho;</em> is:</p>
        <div class="me-eq">
          R = &rho; <span class="me-frac"><span class="me-num">L</span><span class="me-den">A</span></span>
          &nbsp;&nbsp;&rArr;&nbsp;&nbsp; ln R = ln &rho; + ln L &minus; ln A
        </div>
        <p>Differentiating both sides:</p>
        <div class="me-eq">
          <span class="me-frac"><span class="me-num">dR</span><span class="me-den">R</span></span> =
          <span class="me-frac"><span class="me-num">d&rho;</span><span class="me-den">&rho;</span></span> +
          <span class="me-frac"><span class="me-num">dL</span><span class="me-den">L</span></span> &minus;
          <span class="me-frac"><span class="me-num">dA</span><span class="me-den">A</span></span>
        </div>
        <p>For a circular wire of diameter <em>D</em> (area <em>A = &pi;D&sup2;/4</em>), lateral contraction obeys Poisson's ratio &nu; (<em>dD/D = &minus;&nu; dL/L</em>):</p>
        <div class="me-eq">
          <span class="me-frac"><span class="me-num">dA</span><span class="me-den">A</span></span> =
          2 <span class="me-frac"><span class="me-num">dD</span><span class="me-den">D</span></span> =
          &minus;2&nu; <span class="me-frac"><span class="me-num">dL</span><span class="me-den">L</span></span>
          &nbsp;&nbsp;&rArr;&nbsp;&nbsp; With &epsilon; = <span class="me-frac"><span class="me-num">dL</span><span class="me-den">L</span></span>:
          &nbsp; <span class="me-frac"><span class="me-num">dR</span><span class="me-den">R</span></span> = (1 + 2&nu;)&epsilon; + <span class="me-frac"><span class="me-num">d&rho;</span><span class="me-den">&rho;</span></span>
        </div>
        <div class="me-eq">
          <strong>Gauge Factor (K):</strong> &nbsp; K =
          <span class="me-frac"><span class="me-num">dR / R</span><span class="me-den">&epsilon;</span></span> =
          1 + 2&nu; + <span class="me-frac"><span class="me-num">d&rho; / &rho;</span><span class="me-den">&epsilon;</span></span>
        </div>
        <ul>
          <li><strong>Typical Values:</strong> Metal foil/wire gauges have <strong>K &asymp; 2</strong>; semiconductor gauges reach <strong>K &asymp; 100 or higher</strong> due to strong piezoresistivity.</li>
          <li><strong>Quarter-Bridge Measurement:</strong> V<sub>o</sub> &asymp; (V<sub>s</sub> / 4)(dR / R) = <strong>V<sub>s</sub>&middot;K&middot;&epsilon; / 4</strong>. An identical unstrained <em>dummy gauge</em> in the adjacent arm compensates temperature drift.</li>
        </ul>
      `
    },
    {
      heading: '3. Material Requirements, Bonding, Merits, Limits & Uses',
      icon: '&#128295;',
      html: `
        <p><strong>Material Requirements:</strong> High gauge factor K, high electrical resistivity, low temperature coefficient, low hysteresis, and long fatigue life. Standard commercial resistances are <strong>120 &Omega;</strong> and <strong>350 &Omega;</strong>.</p>
        <h4>Step-by-Step Bonding Procedure</h4>
        <ol>
          <li>Clean and lightly roughen the specimen surface, then degrease chemically.</li>
          <li>Apply strain-gauge adhesive, position the gauge accurately, press, and cure completely.</li>
          <li>Solder leads to solder tabs, seal with moisture-resistant protective coating, and verify high insulation resistance to ground.</li>
        </ol>
        <div class="block-adv"><strong>Advantages:</strong> Small, light, high sensitivity, suitable for both static and dynamic strains.</div>
        <div class="block-lim"><strong>Limitations &amp; Errors:</strong> Temperature sensitivity, demands meticulous surface bonding, small raw electrical output, single-use (cannot be peeled off). Major error sources: temperature, adhesive creep, humidity, and lead resistance.</div>
        <p><strong>Applications:</strong> Experimental stress analysis, load cells, pressure transducers, torque meters, bridge girders, and aircraft airframes.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Gauge Factor:</strong> K = 1 + 2&nu; + (d&rho;/&rho;)/&epsilon; (Metals &asymp; 2; Semiconductors &asymp; 100+).',
      '<strong>Bridge:</strong> Quarter bridge V<sub>o</sub> &asymp; V<sub>s</sub>K&epsilon;/4; Dummy gauge cancels temp.',
      '<strong>Common Resistances:</strong> 120 &Omega;, 350 &Omega;.'
    ],
    equations: 'R = ρL/A → dR/R = (1 + 2ν)ε + dρ/ρ → K = 1 + 2ν + (dρ/ρ)/ε',
    bullets: [
      'Wide end loops reduce cross/transverse sensitivity.',
      'Bonding: clean/roughen -> degrease -> glue/press/cure -> solder -> moisture coat -> insulation test.'
    ]
  },
  memory: {
    mnemonic: 'One plus two nu plus rho',
    expansion: [
      '1 — Length change contribution (+dL/L = ε)',
      '2ν — Cross-sectional area Poisson contraction (-dA/A = +2νε)',
      '(dρ/ρ)/ε — Resistivity piezoresistive term'
    ],
    story: 'Stretching a constantan wire pulls 1 unit longer, squeezes 2ν narrower, and shifts internal rho resistance — giving K = 1 + 2ν + (dρ/ρ)/ε!',
    flow: 'Specimen Strain -> Adhesive -> Backing -> Grid ΔR -> Quarter Bridge (+Dummy) -> Vo = Vs·K·ε/4',
    revise30s: [
      'Metals K ≈ 2; Semiconductors K ≈ 100+.',
      '120 Ω and 350 Ω standard gauges.',
      'Errors: temperature, creep, humidity, lead resistance.'
    ]
  },
  flashcards: [
    { front: 'Write the complete derivation expression for Gauge Factor K.', back: 'K = (dR/R)/ε = 1 + 2ν + (dρ/ρ)/ε (1 from length, 2ν from area reduction, (dρ/ρ)/ε from resistivity).' },
    { front: 'Compare K for metal gauges vs semiconductor gauges, and state standard gauge resistances.', back: 'Metals K ≈ 2; Semiconductors K ≈ 100+. Standard resistances are 120 Ω and 350 Ω.' },
    { front: 'Why are bonded foil gauges made with wide end loops?', back: 'To minimise transverse (cross) strain sensitivity perpendicular to the grid axis.' }
  ],
  quiz: [
    {
      q: 'In the gauge factor formula K = 1 + 2ν + (dρ/ρ)/ε, the term 2ν comes from:',
      options: ['Change in wire resistivity', 'Change in cross-sectional area via Poisson ratio', 'Lead wire resistance', 'Self-heating'],
      answer: 1,
      explain: 'Because A = πD²/4, dA/A = 2(dD/D) = -2ν(dL/L), contributing +2ν to dR/R.'
    },
    {
      q: 'What is the approximate quarter-bridge voltage output Vo for supply Vs and strain ε?',
      options: ['Vs·K·ε', 'Vs·K·ε / 2', 'Vs·K·ε / 4', '4·Vs·K·ε'],
      answer: 2,
      explain: 'Quarter bridge gives Vo ≈ (Vs/4)(dR/R) = Vs·K·ε/4.'
    }
  ],
  selfTest: [
    { q: 'Derive K = 1 + 2ν + (dρ/ρ)/ε from R = ρL/A.', a: 'Take ln R = ln ρ + ln L - ln A, differentiate to get dR/R = dρ/ρ + dL/L - dA/A, substitute dA/A = -2ν(dL/L) = -2νε, and divide by ε.' },
    { q: 'List the bonding steps for a foil strain gauge.', a: 'Clean/roughen, degrease, apply adhesive, press and cure, solder leads, apply moisture coat, and test insulation resistance.' },
    { q: 'List four errors affecting strain gauges.', a: 'Temperature, adhesive creep, humidity, and lead resistance.' }
  ],
  commonMistakes: [
    'Dropping the minus sign when writing -dA/A = -(-2νε) = +2νε.',
    'Omitting wide end loops and dummy gauge from the diagram.',
    'Stating semiconductor K is around 2 (metals ≈ 2; semiconductors ≈ 100+).'
  ]
});
